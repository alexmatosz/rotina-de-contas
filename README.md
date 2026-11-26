# Rotina de Contas

Painel semanal para consultores de e-commerce acompanharem a carteira de clientes, para que nenhuma conta passe a semana em branco.

**Demonstração:** https://alexmatosz.github.io/rotina-de-contas/

![Quadro da semana](docs/screenshot.png)

## O problema

A carteira tem dois tipos de cliente:

- **BPO:** a Monvatti executa tudo na conta.
- **Consultoria:** a gente orienta e o cliente executa.

Cada tipo tem a sua rotina semanal, com tarefas como cadastrar tarefa, verificar ADS, verificar anúncios e verificar promoções. Na consultoria há ainda o ciclo da reunião, em quatro etapas: marcar, fazer, subir o relatório no CRM e dar retorno ao cliente.

Com muitas contas, uma planilha ou uma lista de tarefas solta não mostra o que ficou para trás. Este painel mostra.

## O que ele faz

- **BPO e consultoria separados.** Cada tipo tem um selo próprio, uma seção própria no quadro e uma rotina própria.
- **Quadro da semana.** Cada cliente é uma linha e cada tarefa é uma coluna. Um clique marca a tarefa como feita, e um segundo clique marca como "não se aplica". O quadro vai se enchendo de azul conforme a semana anda.
- **Placar.** O topo resume a semana em uma frase, por exemplo "3 de 8 contas estão em dia. 2 contas ainda não foram tocadas". Ao lado aparecem as últimas seis semanas; as que fecharam com conta em branco ficam marcadas.
- **Consultorias.** As quatro etapas da reunião aparecem numa trilha, junto com a data e o próximo passo.
- **Retorno ao cliente.** O painel de cada cliente guarda as anotações da semana e gera o texto do retorno pronto para colar no WhatsApp.
- **Cadastro.** Registra o tipo de atendimento, o responsável, os canais de venda, o ERP (Bling, Tray, Magazord, Olist) e o DRE (Mercado Turbo, Gestor Seller). Também permite incluir tarefas extras por cliente, além de editar a rotina, arquivar clientes e navegar pelo histórico semana a semana.

## Como foi feito

- Uma única página em HTML, CSS e JavaScript puro, sem framework e sem etapa de build.
- Identidade visual seguindo o manual de marca da Monvatti:
  - Azul Principal `#1735F5` e Carvão `#242226`, na proporção 60/25/15;
  - tipografia Poppins nos títulos e Inter no texto;
  - o padrão gráfico do símbolo no cabeçalho.
- Suporte a tema escuro, layout responsivo e navegação por teclado.

### Dados

- **No uso real**, a página roda como um Artifact do claude.ai e guarda os dados no banco do próprio Artifact, sincronizado entre dispositivos. Há um documento por semana, para manter o histórico.
- **Nesta demonstração**, o arquivo `site/local-db.js` oferece a mesma interface usando o `localStorage`. A página abre com clientes fictícios, e o que você marcar fica salvo só no seu navegador. O botão "Restaurar exemplo", no rodapé, volta ao estado inicial.

## Estrutura

```
rotina-de-contas.html   página original (versão do Artifact)
site/                   versão publicada no GitHub Pages
  index.html            gerado a partir da página original
  local-db.js           banco local com dados de exemplo
  build.ps1             gera site/index.html
brand/                  logo e padrão gráfico da Monvatti
```

Para atualizar a demonstração depois de editar `rotina-de-contas.html`:

```powershell
powershell -File site/build.ps1
```
