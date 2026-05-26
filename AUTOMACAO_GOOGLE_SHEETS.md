# Automação: Envio Automático de PDF para Leads

## Configuração Rápida (5 minutos)

### Passo 1: Criar Google Sheet para receber leads

1. Acesse [Google Sheets](https://sheets.google.com)
2. Clique em "Criar nova planilha"
3. Renomeie para "Leads Elevare"
4. Crie colunas: `Nome`, `Telefone`, `Email`, `Data`, `PDF Enviado`
5. Copie o ID da planilha da URL: `https://docs.google.com/spreadsheets/d/{ID_AQUI}/edit`

### Passo 2: Criar automação no Google Apps Script

1. Na planilha, vá para **Extensões** → **Apps Script**
2. Cole o código abaixo:

```javascript
// Webhook para receber dados do seu site
function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSheet();
  const data = JSON.parse(e.postData.contents);
  
  // Adicionar linha na planilha
  sheet.appendRow([
    data.nome,
    data.telefone,
    data.email,
    new Date().toLocaleString('pt-BR'),
    "Pendente"
  ]);
  
  // Enviar PDF automaticamente
  enviarChecklistPDF(data.email, data.nome);
  
  return ContentService.createTextOutput(JSON.stringify({status: "ok"}))
    .setMimeType(ContentService.MimeType.JSON);
}

// Função para enviar PDF via Gmail
function enviarChecklistPDF(email, nome) {
  try {
    // Criar o PDF (você pode usar um arquivo existente do Drive)
    const pdfUrl = "https://drive.google.com/uc?export=download&id=SEU_ID_DO_PDF_AQUI";
    
    // Enviar e-mail com o PDF
    GmailApp.sendEmail(
      email,
      "🎁 Seu Checklist Gratuito - Elevare",
      `Olá ${nome},\n\nObrigada por preencher o formulário! 🎁\n\nAqui está seu checklist gratuito para transformar a experiência do seu paciente.\n\nBaixe aqui: ${pdfUrl}\n\nQualquer dúvida, é só responder!\n\nAbraços,\nFufa Abbas\n\n---\nFufa Abbas - Estrategista em Experiência do Cliente\nfufaabbas.com`,
      {
        from: "fufaabbas@gmail.com"
      }
    );
    
    console.log("E-mail enviado para: " + email);
  } catch (error) {
    console.error("Erro ao enviar e-mail: " + error);
  }
}
```

3. Clique em **Salvar** (nome: "Automacao Leads")
4. Clique em **Executar** → Autorize o acesso
5. Vá para **Acionadores** (ícone de relógio)
6. Clique em **Criar novo acionador**
   - Função: `doPost`
   - Evento: `Do HTTP POST`
7. Clique em **Salvar**

### Passo 3: Pegar a URL do Webhook

1. Vá para **Implantações** (ícone de caixa)
2. Clique em **Nova implantação** → Tipo: **Aplicação Web**
3. Execute como: Sua conta
4. Quem tem acesso: Qualquer pessoa
5. Clique em **Implantar**
6. Copie a URL gerada (algo como: `https://script.google.com/macros/d/...`)

### Passo 4: Adicionar a URL no seu site

Envie a URL do webhook para mim ou adicione como variável de ambiente:
```
ZAPIER_WEBHOOK_URL=https://script.google.com/macros/d/SEU_ID_AQUI/usercontent/execute
```

### Passo 5: Fazer upload do PDF

1. Acesse [Google Drive](https://drive.google.com)
2. Faça upload do arquivo `Checklist-7-Erros-Experiencia-Paciente.pdf`
3. Clique com botão direito → **Compartilhar**
4. Mude para "Qualquer pessoa com o link"
5. Copie o ID do arquivo da URL
6. No Apps Script, substitua `SEU_ID_DO_PDF_AQUI` pelo ID real

## Resultado Final

✅ Lead preenche o popup
✅ Dados vão para Google Sheets
✅ PDF é enviado automaticamente via Gmail
✅ Você recebe notificação no Manus

## Alternativa: Usar Zapier (Grátis)

Se preferir usar Zapier em vez de Google Sheets:

1. Acesse [Zapier](https://zapier.com)
2. Crie um Zap: **Webhook** → **Gmail**
3. Configure para enviar PDF quando receber dados do seu site
4. Copie a URL do webhook do Zapier
5. Adicione como `ZAPIER_WEBHOOK_URL`

---

**Precisa de ajuda? Me avise!**
