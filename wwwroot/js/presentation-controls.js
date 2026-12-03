window.presentationControls = (() => {
    let dotNetReference;
    let channel;
    let currentIndex = 0;
    let demoCount = 0;
    let slideCount = 0;
    let isPresenterMode = false;
    const senderId = `${Date.now()}-${Math.random()}`;
    const slideStorageKey = "blazor-presentation-current-index";
    const counterStorageKey = "blazor-presentation-demo-count";
    const channelName = "blazor-presentation";

    function handleKeyDown(event) {
        if (event.altKey || event.ctrlKey || event.metaKey ||
            event.target instanceof HTMLElement &&
            event.target.closest("input, textarea, select, [contenteditable='true']")) {
            return;
        }

        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            dotNetReference?.invokeMethodAsync("Navigate", event.key === "ArrowRight" ? 1 : -1);
        }
    }

    function isValidIndex(index) {
        return Number.isInteger(index) && index >= 0 && index < slideCount;
    }

    function isValidCounter(value) {
        return Number.isInteger(value) && value >= 0;
    }

    function saveState() {
        localStorage.setItem(slideStorageKey, String(currentIndex));
        localStorage.setItem(counterStorageKey, String(demoCount));
    }

    function sendStateSync() {
        channel?.postMessage({
            type: "state-sync",
            state: { slideIndex: currentIndex, demoCount },
            senderMode: "presenter",
            senderId
        });
    }

    function applyState(slideIndex, nextDemoCount) {
        const indexChanged = currentIndex !== slideIndex;
        const counterChanged = demoCount !== nextDemoCount;
        if (!indexChanged && !counterChanged) {
            return;
        }

        currentIndex = slideIndex;
        demoCount = nextDemoCount;
        saveState();
        const reference = dotNetReference;
        reference?.invokeMethodAsync("SetPresentationState", currentIndex, demoCount).catch(error => {
            if (dotNetReference === reference) {
                console.error("Unable to apply synchronized presentation state.", error);
            }
        });
    }

    function handleChannelMessage(event) {
        const message = event.data;
        if (!message || message.senderId === senderId) {
            return;
        }

        if (message.type === "state-request") {
            if (isPresenterMode) {
                sendStateSync();
            }
            return;
        }

        if (message.type === "navigation-request") {
            if (isPresenterMode && (message.direction === -1 || message.direction === 1)) {
                dotNetReference?.invokeMethodAsync("Navigate", message.direction).catch(error => {
                    if (dotNetReference) {
                        console.error("Unable to apply the requested presentation navigation.", error);
                    }
                });
            }
            return;
        }

        if (isPresenterMode) {
            return;
        }

        if (message.type === "state-sync" && message.state) {
            if (message.senderMode === "presenter" &&
                isValidIndex(message.state.slideIndex) &&
                isValidCounter(message.state.demoCount)) {
                applyState(message.state.slideIndex, message.state.demoCount);
            }
            return;
        }

        if (message.type === "slide-change" && isValidIndex(message.slideIndex)) {
            applyState(message.slideIndex, demoCount);
        } else if (message.type === "counter-update" && isValidCounter(message.demoCount)) {
            applyState(currentIndex, message.demoCount);
        }
    }

    return {
        async connect(reference, presenterMode, initialIndex, initialDemoCount, totalSlides) {
            if (typeof BroadcastChannel === "undefined") {
                throw new Error("This browser does not support synchronized presentation windows.");
            }

            dotNetReference = reference;
            isPresenterMode = presenterMode;
            slideCount = totalSlides;
            channel = new BroadcastChannel(channelName);
            channel.addEventListener("message", handleChannelMessage);

            const storedIndex = Number(localStorage.getItem(slideStorageKey));
            const storedDemoCount = Number(localStorage.getItem(counterStorageKey));
            currentIndex = isValidIndex(storedIndex) ? storedIndex : initialIndex;
            demoCount = isValidCounter(storedDemoCount) ? storedDemoCount : initialDemoCount;
            saveState();
            if (currentIndex !== initialIndex || demoCount !== initialDemoCount) {
                await dotNetReference.invokeMethodAsync("SetPresentationState", currentIndex, demoCount);
            }

            window.addEventListener("keydown", handleKeyDown);
            if (isPresenterMode) {
                sendStateSync();
            } else {
                channel.postMessage({ type: "state-request", senderId });
            }
        },
        disconnect() {
            window.removeEventListener("keydown", handleKeyDown);
            channel?.removeEventListener("message", handleChannelMessage);
            channel?.close();
            channel = undefined;
            dotNetReference = undefined;
            isPresenterMode = false;
        },
        publishSlide(index) {
            if (!isPresenterMode || !isValidIndex(index) || index === currentIndex) {
                return;
            }

            currentIndex = index;
            saveState();
            channel?.postMessage({ type: "slide-change", slideIndex: currentIndex, senderId });
        },
        publishCounter(value) {
            if (!isPresenterMode || !isValidCounter(value) || value === demoCount) {
                return;
            }

            demoCount = value;
            saveState();
            channel?.postMessage({ type: "counter-update", demoCount, senderId });
        },
        requestNavigation(direction) {
            if (!isPresenterMode && (direction === -1 || direction === 1)) {
                channel?.postMessage({ type: "navigation-request", direction, senderId });
            }
        },
        async toggleFullscreen() {
            if (document.fullscreenElement) {
                await document.exitFullscreen();
            } else {
                await document.documentElement.requestFullscreen();
            }
        }
    };
})();
