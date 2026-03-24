# Formulário de Contato com Gmail + Nodemailer

## Como funciona

O formulário de contato envia emails automaticamente usando Gmail através do Nodemailer.

## Configuração

1. Copie `.env.example` para `.env.local`:
   ```bash
   cp .env.example .env.local
   ```

2. Configure as variáveis no `.env.local`:
   - `GMAIL_USER`: Seu email do Gmail
   - `GMAIL_APP_PASSWORD`: App Password do Gmail (não use a senha normal)
   - `CONTACT_TO_EMAIL`: Email que receberá as mensagens (opcional, padrão é GMAIL_USER)

## Como gerar App Password do Gmail

1. Acesse [Google Account](https://myaccount.google.com/)
2. Vá em "Segurança" → "Verificação em duas etapas"
3. Role para baixo e clique em "Senhas de app"
4. Selecione "Mail" e "Outro"
5. Copie a senha gerada (16 caracteres)

## Teste

1. Execute `npm run dev`
2. Acesse `http://localhost:3000/#contato`
3. Preencha e envie o formulário
4. Verifique o email de destino

## Mensagens de feedback

- ✅ **Sucesso**: "Mensagem enviada com sucesso! Obrigado pelo contato! Responderemos em até 24 horas."
- ❌ **Erro**: "Erro ao enviar mensagem" + detalhes do erro