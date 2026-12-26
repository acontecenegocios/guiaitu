# Acontece Negócios — versão nacional (v2)

Esta versão foi criada em uma branch independente e dentro da pasta `nacional/`. A versão atual da raiz do repositório não foi alterada.

## Objetivo
Diretório nacional leve para descoberta de empresas por serviço, categoria, município e estado, com anúncio anual de R$ 129,90 e jornada de autoatendimento.

## Estado desta entrega
- Landing page responsiva e leve, sem framework JavaScript.
- Busca demonstrativa com campos de serviço e localidade.
- Navegação inicial por cidades.
- Apresentação comercial do plano anual de R$ 129,90.
- Estrutura visual e conteúdo em português brasileiro.
- Nenhum checkout real, conta de anunciante, catálogo de empresas ou publicação automática foi ativado nesta etapa.

## Próximas integrações obrigatórias antes de vender
1. Backend e banco de dados para contas, empresas, categorias, cidades, pagamentos e renovação.
2. Checkout Mercado Pago em ambiente de teste; ativação em produção somente após credenciais, testes e autorização do proprietário.
3. Webhook assinado para confirmar pagamentos no servidor. Nunca confiar em retorno do navegador.
4. Painel do anunciante para criar, editar, renovar e acompanhar o perfil.
5. Moderação, verificação de titularidade, prevenção a fraude, denúncia e remoção de dados.
6. Catálogo oficial de municípios (IBGE) e taxonomia de categorias.
7. Páginas estáticas/prerenderizadas por cidade/categoria/empresa, com sitemap e canonical.

## SEO e qualidade
Não criar milhares de páginas vazias ou quase idênticas. Páginas de cidade/categoria só devem ser indexáveis quando oferecerem empresas reais, conteúdo útil, navegação e informações locais suficientes. Páginas sem resultados devem ficar fora do índice até terem conteúdo. Dados estruturados devem refletir apenas informações verdadeiras e visíveis.

## Testar localmente
Abra `index.html` em um navegador ou sirva a pasta com um servidor estático. A busca atual é demonstrativa e exibe aviso de catálogo ainda não publicado.
