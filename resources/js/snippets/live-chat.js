const liveChatButton = document.querySelector('#live-chat');

function interactWithIframe(iframeSelector) {
    const iframe = document.querySelector(iframeSelector);
    if (iframe) {
        const iframeDocument = iframe.contentDocument;
        if (iframeDocument) {
            const dummyChatButton = iframeDocument.querySelector('button');
            if (dummyChatButton) {
                dummyChatButton.click();
            }
        }
    }
}

if (liveChatButton) {
    liveChatButton.addEventListener('click', () => {
        interactWithIframe('#dummy-chat-button-iframe');
        interactWithIframe('#ShopifyChat');
    });
}