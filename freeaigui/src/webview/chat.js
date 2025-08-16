(function() {
    const vscode = acquireVsCodeApi(); // API para comunicação com a extensão

    const messagesDiv = document.getElementById('messages');
    const chatInput = document.getElementById('chatInput');
    const sendButton = document.getElementById('sendButton');

    // Função para adicionar uma mensagem ao chat
    function addMessage(sender, message) {
        const p = document.createElement('p');
        p.innerHTML = `<strong>${sender}:</strong> ${message}`;
        messagesDiv.appendChild(p);
        messagesDiv.scrollTop = messagesDiv.scrollHeight; // Rola para o final
    }

    // Lida com o clique no botão Enviar
    sendButton.addEventListener('click', () => {
        const message = chatInput.value.trim();
        if (message) {
            addMessage('Você', message);
            chatInput.value = ''; // Limpa o campo de entrada

            // Opcional: Enviar a mensagem para a extensão (se precisar de lógica no TS)
            // vscode.postMessage({
            //     command: 'sendMessage',
            //     text: message
            // });
        }
    });

    // Lida com a tecla Enter no campo de entrada
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendButton.click();
        }
    });

    // Opcional: Receber mensagens da extensão (se a extensão quiser enviar algo para o chat)
    // window.addEventListener('message', event => {
    //     const message = event.data; // A mensagem vinda da extensão
    //     if (message.command === 'addBotMessage') {
    //         addMessage('Bot', message.text);
    //     }
    // });

})();