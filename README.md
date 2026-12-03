# Documentação da Syl

Site em português do Brasil e inglês sobre a [Syl](https://github.com/igorrochap/syl), uma CLI que coordena os Roles `plan`, `implement` e `review` com Harnesses como Claude Code e Codex. Desenvolvido por **Maria Luisa Alaquoke e Igor Rocha Pereira**, na atividade prática **Doc as Code — IFAL**.

- Repositório da documentação: https://github.com/quokequack/doc-syl
- Endereço configurado para publicação: https://quokequack.github.io/doc-syl/
- Código de referência da Syl: [`5dd6cab`](https://github.com/igorrochap/syl/tree/5dd6cabfd4f7b23033c04fbad994f2e969623440), consultado em 01/12/2026.

O endereço configurado só estará disponível com esta edição depois que as alterações forem enviadas e o deploy terminar com sucesso.

## Executar localmente

Pré-requisitos: Node.js 20 ou superior e npm. O workflow usa Node.js 24. Essas dependências pertencem ao site; a instalação da CLI Syl está no guia de instalação.

```bash
npm ci
npm run start -- --no-open
```

Acesse http://localhost:3000/doc-syl/. O comando gera os dois idiomas e os serve no mesmo endereço, com troca de idioma e preferência salva. Execute o comando novamente para pré-visualizar alterações nos arquivos.

Para editar com recarga automática, use `npm run dev -- --no-open` em português ou `npm run dev -- --locale en --no-open` em inglês. O servidor de edição carrega um idioma por vez.

## Validar a produção

```bash
npm run build
npm run serve -- --no-open
```

O build gera `build/` e falha em links internos ou referências Markdown quebradas. O servidor exibe o resultado em http://localhost:3000/doc-syl/. A pasta `build/` é ignorada pelo Git.

Confira no navegador a página inicial, as categorias, a troca das abas de instalação, os dois diagramas Mermaid, os destaques, o blog e a página Sobre. Verifique também o menu móvel, o modo escuro e o destino de “Editar esta página”.

No build de produção, `/doc-syl/` serve português e `/doc-syl/en/` serve inglês. Ao abrir uma página sem prefixo de idioma, o site usa a preferência salva no menu ou o primeiro idioma compatível na lista do navegador. O português do Brasil é a alternativa quando nenhum idioma da lista é compatível. Links que já começam com `/doc-syl/en/` abrem em inglês.

## Organização

```text
.github/workflows/deploy.yml       # Validação e publicação
blog/                             # Post de lançamento, autores e tags
docs/
  intro.md                        # Visão geral da Syl
  guia-do-usuario/                 # Instalação, uso, configuração e diagnóstico
  arquitetura/                    # Componentes, dados e fluxo de execução
  glossario.md
  fontes.md                       # Revisão e fontes primárias
i18n/en/                          # Páginas, blog e textos da interface em inglês
src/
  components/HomepageFeatures/    # Os três Roles na página inicial
  css/custom.css                  # Paleta e estilos
  pages/index.js                  # Página inicial
  pages/sobre.md                  # Contexto acadêmico e autoria
static/img/syl-*.svg               # Identidade gráfica da documentação
docusaurus.config.js              # Idioma, endereço, plugins e navegação
sidebars.js                       # Sidebar gerada pelos diretórios
```

## Publicar no GitHub Pages

O workflow segue a [documentação de deployment do Docusaurus](https://docusaurus.io/docs/deployment#triggering-deployment-with-github-actions). Pull requests validam o build; pushes em `main` validam e publicam. Também há acionamento manual pela aba Actions, com deploy restrito à branch `main`.

1. No repositório `quokequack/doc-syl`, acesse **Settings → Pages → Build and deployment → Source → GitHub Actions**.
2. Revise as alterações, faça os commits com autoria real e envie a branch para o GitHub. Integre em `main` quando a revisão terminar.
3. Acompanhe os jobs **Build Docusaurus** e **Publicar no GitHub Pages** na aba Actions.
4. Depois do sucesso, abra https://quokequack.github.io/doc-syl/ e confira estilos, abas, imagens, diagramas e links.

A configuração usa `url: https://quokequack.github.io` e `baseUrl: /doc-syl/`. Se o dono ou o nome do repositório mudar, ajuste também `organizationName`, `projectName`, os links do rodapé e os dois `editUrl`. O link de edição precisa terminar em `/tree/main/` para apontar ao arquivo correto.

O workflow prepara a publicação, mas não ativa a configuração Pages do repositório nem comprova que um deploy remoto já aconteceu.

## Atendimento à atividade

| Exigência do PDF | Implementação |
| --- | --- |
| Pelo menos cinco páginas e duas categorias ordenadas | Onze páginas em `docs/`, com Guia do usuário e Arquitetura nas posições 2 e 3, ambas com índice gerado. |
| Português, identidade, navbar, rodapé e edição | Configuração `pt-BR`, links próprios, logotipo e paleta personalizados. |
| Três tipos de admonition | `info`, `tip`, `note` e `warning` nos guias. |
| Dois códigos com título e um com destaque | Blocos nomeados nos guias e linhas destacadas na instalação e configuração. |
| MDX com abas | `docs/guia-do-usuario/instalacao.mdx`, com Linux, macOS e Windows com WSL. |
| Mermaid, tabela e imagem | Diagramas em arquitetura e fluxo; tabelas de configuração e dados; SVG exibido na introdução. |
| Três ou mais links internos | Links cruzados entre introdução, instalação, uso, arquitetura e diagnóstico. |
| Página inicial, Sobre e blog com autor | Página inicial com os três Roles, `src/pages/sobre.md` e lançamento com os dois autores cadastrados. |
| Build e publicação automática | `.github/workflows/deploy.yml`, com build em PR e deploy de `main`. |
| Versionamento em dupla e reflexão | Commits reais de cada integrante e revisão da reflexão são responsabilidade da dupla. |

## Entrega acadêmica

Informe os dois integrantes, o link do repositório e o link do site depois de verificar a publicação. Confirme que o colega aceitou o convite de colaboração e que o histórico contém contribuições reais dos dois; não altere a autoria de commits para simular participação.

Proposta de reflexão para a dupla revisar e adaptar à própria experiência (sete linhas, compondo um parágrafo):

> A abordagem Docs as Code permite manter a documentação versionada junto com seu histórico de alterações.
> O Git facilita comparar versões, revisar contribuições da dupla e recuperar conteúdo anterior.
> Markdown torna os arquivos portáveis, e o MDX permite acrescentar recursos como abas.
> O build automatizado ajuda a encontrar links internos quebrados antes da publicação.
> Em comparação com um editor de texto ou uma wiki, a preparação inicial exige mais conhecimento de terminal, Git e configuração.
> Também é necessário manter as dependências e conferir se os exemplos continuam compatíveis com o software.
> Para a Syl, essa abordagem aproxima a manutenção dos guias das mudanças feitas na própria ferramenta.

## Atualizar o conteúdo

Use front matter com título, descrição e posição. Para links entre documentos, prefira caminhos relativos para os arquivos `.md` e `.mdx`. Mantenha os termos do glossário e indique exemplos fictícios como exemplos. Consulte o código e os ADRs ao alterar instruções; atualize a revisão em `docs/fontes.md` quando necessário.

Atualize a página correspondente em `i18n/en/` quando editar o conteúdo em português. Use os mesmos nomes de arquivo, slugs e IDs de seção nos dois idiomas para preservar os links ao trocar de idioma. Para extrair novos textos da interface, execute `npm run write-translations -- --locale en` e traduza as novas entradas nos catálogos JSON.

Antes de integrar uma mudança, execute `npm run build`. Combine com o colega a divisão de arquivos e revise o diff antes de enviar seus commits. Um gerador estático transforma esse conteúdo em HTML, CSS e JavaScript distribuíveis sem exigir um backend de aplicação para servir os guias.
