# Bin2Dec

> Conversor de números binários para decimais desenvolvido com Angular, com foco em reatividade, componentização e formulários baseados em Signals.

![Angular](https://img.shields.io/badge/Angular-DD0031?style=flat-square&logo=angular&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)

## Sobre o projeto

O Bin2Dec é uma aplicação front-end que converte números binários de até 8 dígitos em seus equivalentes decimais. O projeto foi desenvolvido como exercício prático de Angular moderno, com o objetivo de aplicar conceitos do framework em uma aplicação funcional e de baixa complexidade.

Além da conversão, a aplicação possui um histórico gerenciado de forma reativa e componentes com responsabilidades distintas.

## Demonstração

<!-- Adicione uma captura de tela real do projeto e substitua este comentário:
![Interface do Bin2Dec](./assets/preview.png)
-->

## Funcionalidades

- Conversão de números binários para decimais, de 0 a 255.
- Validação de entradas com 1 a 8 caracteres, exclusivamente 0 e 1.
- Contador reativo de caracteres com indicadores visuais.
- Exibição de mensagens de erro para entradas inválidas.
- Limpeza do formulário e do resultado.
- Histórico de conversões realizadas e opção de limpá-lo.
- Layout responsivo para celulares, tablets e computadores.
- Tema claro e escuro conforme a preferência do sistema.

## Tecnologias

| Tecnologia   | Finalidade                                        |
| ------------ | ------------------------------------------------- |
| Angular      | Estrutura da aplicação, componentes e reatividade |
| TypeScript   | Tipagem, contratos de dados e lógica de conversão |
| Signal Forms | Gerenciamento do modelo do formulário             |
| Tailwind CSS | Estilização, estados visuais e responsividade     |
| HTML e CSS   | Semântica                                         |

## Arquitetura

O projeto utiliza componentes standalone, organizados por funcionalidade e responsabilidade.

```text
src/
├── app/
│   ├── bin2dec/
│   │   ├── converter-form/
│   │   ├── converter-header/
│   │   ├── converter-history/
│   │   ├── converter-page.ts
│   │   ├── converter-page.html
│   │   └── converter-page.css
│   ├── components/
│   │   ├── button-theme/
│   │   └── length-counter/
│   ├── app.config.ts
│   ├── app.ts
│   ├── app.html
│   └── app.css
├── index.html
├── main.ts
└── styles.css
```

| Componente | Responsabilidade |
| --- | --- |
| `ConverterPage` | Composição da página e gerenciamento do histórico |
| `ConverterForm` | Entrada, validação, conversão e emissão de resultados |
| `ConverterHeader` | Cabeçalho e projeção de conteúdo |
| `ConverterHistory` | Exibição do histórico e emissão do evento de limpeza |
| `LengthCounter` | Contagem de caracteres e estados visuais derivados |
| `ButtonTheme` | Estrutura visual do controle de tema |

### Fluxo de dados

```mermaid
flowchart TD
    F[ConverterForm] -->|newConversion| P[ConverterPage]
    P -->|conversionHistory| H[ConverterHistory]
    H -->|cleanHistory| P
    F -->|textLength| L[LengthCounter]
```

O formulário emite os resultados válidos para o componente pai, que mantém o histórico em um Signal. O histórico recebe os dados por um input e solicita a limpeza por um output, sem alterar diretamente o estado do componente pai.

## Aprendizados

### Angular

| Conceito | Aplicação prática |
| --- | --- |
| `signal()` | Estado da entrada, resultado, erro e histórico |
| `computed()` | Derivação do comprimento da entrada e das cores do contador |
| `input.required()` | Contratos de entrada para histórico e contador |
| `output()` | Emissão de novas conversões e solicitações de limpeza |
| `form()` e `FormField` | Vinculação reativa do modelo ao campo de entrada |
| `reset()` | Reinicialização do formulário |
| `@if` e `@for` | Renderização condicional e de listas |
| Property, event e class binding | Vinculação de propriedades, eventos e classes CSS |
| `ng-content` | Projeção do botão de tema no cabeçalho |
| `host` | Configuração de atributos, classes e estados visuais |
| Seletores por atributo | Componentes aplicados a `button` e `section` nativos |

### TypeScript e engenharia de software

- Tipagem de modelos e eventos por meio das interfaces `BinaryData` e `Conversion`.
- Validação de strings com expressões regulares.
- Conversão entre bases numéricas utilizando `parseInt(valor, 2)`.
- Atualização imutável do histórico com o spread operator.
- Separação de responsabilidades e composição de componentes.
- Investigação de estados inconsistentes e tratamento de entradas inválidas.

### Interface e experiência do usuário

- Layout responsivo com Tailwind CSS.
- Variáveis CSS para cores e temas.
- Feedback visual de erro, sucesso e estado neutro.
- Estados de foco, hover e desabilitação de controles.
- Uso de elementos HTML semânticos.

## Desafios e decisões técnicas

### Validação e limpeza do formulário

A validação utiliza a expressão regular `^[01]{1,8}$`. Ao apagar o conteúdo da entrada, o resultado retorna a zero e a mensagem de erro é removida. A limpeza explícita também reinicializa o Signal Form.

**Aprendizado:** manter o valor da entrada, o resultado e o estado de erro consistentes durante as interações do usuário.

### Gerenciamento do histórico

O histórico foi centralizado no `ConverterPage` e atualizado de maneira imutável. Os componentes filhos se comunicam por inputs e outputs.

**Aprendizado:** controlar o fluxo de dados entre componentes sem compartilhar mutações diretamente.

### Reutilização de componentes

O contador foi separado da lógica de conversão e recebe apenas o comprimento da entrada. O cabeçalho utiliza projeção de conteúdo para receber o controle de tema.

**Aprendizado:** definir responsabilidades e interfaces de comunicação mais específicas para cada componente.

## Casos de teste previstos

| Entrada | Resultado esperado |
| --- | --- |
| `0` | 0 |
| `1010` | 10 |
| `11111111` | 255 |
| `00000001` | 1 |
| `10201` | Erro de validação |
| `101010101` | Erro de validação |
| Campo vazio | Conversão desabilitada |

Os cenários acima descrevem resultados esperados; não representam testes automatizados executados.

## Executando localmente

Com o repositório completo e uma versão do Node.js compatível com suas dependências:

```bash
npm install
npx ng serve
```

Acesse `http://localhost:4200`.

## Referências

- [Angular](https://angular.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [TypeScript](https://www.typescriptlang.org/)

Projeto desenvolvido como parte da minha jornada de aprendizagem prática em desenvolvimento de software.
