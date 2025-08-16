import * as vscode from 'vscode';
import * as path from 'path';

export function activate(context: vscode.ExtensionContext) {
    console.log('Parabéns, sua extensão "vscodechat" está ativa!');

    let disposable = vscode.commands.registerCommand('vscodechat.openChat', () => {
        const panel = vscode.window.createWebviewPanel(
            'chatView', // Identificador interno do webview
            'Kilo Code Chat', // Título que aparece na aba
            vscode.ViewColumn.One, // Onde o painel deve ser aberto (na primeira coluna)
            {
                enableScripts: true, // Habilita scripts no webview (necessário para o chat.js)
                localResourceRoots: [vscode.Uri.file(path.join(context.extensionPath, 'src', 'webview'))] // Permite acesso a recursos locais
            }
        );

        // Define o conteúdo HTML do webview
        panel.webview.html = getWebviewContent(context);

        // Opcional: Lida com mensagens enviadas do webview para a extensão
        // panel.webview.onDidReceiveMessage(
        //     message => {
        //         switch (message.command) {
        //             case 'sendMessage':
        //                 vscode.window.showInformationMessage(`Mensagem do chat: ${message.text}`);
        //                 // Aqui você pode adicionar lógica para processar a mensagem
        //                 // e, talvez, enviar uma resposta de volta para o webview:
        //                 // panel.webview.postMessage({ command: 'addBotMessage', text: 'Recebi sua mensagem!' });
        //                 return;
        //         }
        //     },
        //     undefined,
        //     context.subscriptions
        // );
    });

    context.subscriptions.push(disposable);
}

function getWebviewContent(context: vscode.ExtensionContext) {
    const webviewPath = path.join(context.extensionPath, 'src', 'webview');

    // Obtenha os URIs para os arquivos HTML, CSS e JS
    const htmlPath = vscode.Uri.file(path.join(webviewPath, 'chat.html'));
    const cssPath = vscode.Uri.file(path.join(webviewPath, 'chat.css'));
    const jsPath = vscode.Uri.file(path.join(webviewPath, 'chat.js'));

    // Converta os URIs para serem acessíveis pelo webview
    const htmlUri = htmlPath.with({ scheme: 'vscode-resource' });
    const cssUri = cssPath.with({ scheme: 'vscode-resource' });
    const jsUri = jsPath.with({ scheme: 'vscode-resource' });

    // Leia o conteúdo do arquivo HTML
    let htmlContent = require('fs').readFileSync(htmlPath.fsPath, 'utf8');

    // Substitua os caminhos relativos no HTML pelos URIs acessíveis pelo webview
    htmlContent = htmlContent.replace('./chat.css', cssUri.toString());
    htmlContent = htmlContent.replace('./chat.js', jsUri.toString());

    return htmlContent;
}


export function deactivate() {}