# Sá+ Odontologia — protótipo de site

Protótipo de site criado por **Júlio Vinícius** (estúdio **MangueX**) para oferecer à Sá+ Odontologia, clínica odontológica no Janga, Paulista – PE.

O objetivo é mostrar à clínica, com a identidade e as fotos reais dela, como um site próprio pode atrair pacientes pelo Google, passar confiança e organizar o agendamento pelo WhatsApp.

> Este é um protótipo feito para apresentar e oferecer à clínica. Alguns dados ainda precisam ser confirmados pela clínica antes de uma publicação oficial (veja abaixo).

**Prévia online:** https://samaisodontologia.netlify.app

## O que o protótipo inclui

- **Página inicial** (`index.html`): abertura com foto, equipe, tratamentos, clareamento, resultados, primeira consulta, galeria, perguntas frequentes, contato com mapa e rodapé completo.
- **Agendamento** (`agendamento.html`): o paciente escolhe tratamento, dia e turno, e a mensagem chega pronta no WhatsApp da recepção.
- **Ficha de saúde** (`anamnese.html`): o paciente preenche a anamnese antes da consulta e envia o arquivo pelo WhatsApp.
- **Prontuário** (`prontuario.html`): uso interno da equipe; importa a ficha, tem odontograma clicável, plano de tratamento e custos, e gera o documento em PDF.
- **Privacidade** (`privacidade.html`): política de privacidade conforme a LGPD.

### Recursos

- Selo "Aberto agora", calculado pelo horário de Recife
- Botão flutuante do WhatsApp
- SEO local (dados estruturados de clínica odontológica) e prévia ao compartilhar o link
- Layout responsivo, testado em celular (360 e 390 px) e desktop
- Acessível por teclado e com respeito à preferência por movimento reduzido
- Sem banco de dados: nenhum dado de paciente fica armazenado no site

## Tecnologias

HTML, CSS e JavaScript puros, sem dependências nem build. Fontes Sora (títulos) e Inter (textos) via Google Fonts.

## Estrutura

```
README.md
sa/                   site completo
  index.html            página principal
  agendamento.html      formulário de agendamento
  anamnese.html         ficha de saúde do paciente
  prontuario.html       prontuário da equipe + PDF
  privacidade.html      política de privacidade
  config.js             dados da clínica (endereço, horários, telefone, mensagens)
  prontuario-campos.js  perguntas da anamnese
  prontuario.css        estilo da ficha e do prontuário
  img/                  fotos, monogramas, favicons e imagem de compartilhamento
```

Endereço, horários, telefone e mensagens do WhatsApp ficam todos em `config.js`. Basta editar ali para atualizar todas as páginas.

## Como rodar

Abra `sa/index.html` no navegador. Não precisa instalar nada.

Para publicar na Netlify a partir deste repositório: **Publish directory = `sa`** e comando de build vazio.

## Pendências antes de uma publicação oficial

- Confirmar com a clínica o endereço e o número da loja
- Preencher em `config.js` o responsável técnico e o CRO-PE (exigência do CFO para publicidade odontológica)
- Confirmar o CRO-PE dos dentistas no prontuário
- Revisão jurídica da política de privacidade
- Autorização por escrito dos pacientes para as fotos de antes e depois

## Créditos

Desenvolvido por **Júlio Vinícius** · estúdio **MangueX**.

Marca, fotos e conteúdo pertencem à Sá+ Odontologia e foram usados apenas para apresentar esta proposta à clínica.
