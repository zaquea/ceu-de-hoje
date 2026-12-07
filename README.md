# Céu de Hoje

Uma maneira simples de consultar as condições atuais do tempo na sua cidade.

O **Céu de Hoje** é um pequeno projeto web desenvolvido para consultar informações meteorológicas de diferentes cidades. A aplicação utiliza a API OpenWeatherMap para buscar os dados e apresentá-los diretamente na página.

## Sobre o projeto

A ideia é oferecer uma consulta rápida ao clima, sem menus complicados ou informações desnecessárias.

Basta informar o nome de uma cidade para visualizar os dados meteorológicos disponíveis.

## O que é possível consultar

- Temperatura atual em graus Celsius.
- Sensação térmica.
- Descrição das condições climáticas.
- Consulta de diferentes cidades.
- Busca pelo botão ou pela tecla Enter.

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript
- [OpenWeatherMap API](https://openweathermap.org/api)

## Como funciona

A aplicação recebe o nome da cidade informado pelo usuário e realiza uma requisição à API do OpenWeatherMap.

Os dados retornados são utilizados para atualizar as informações exibidas na página.

## Configuração

Para utilizar o projeto, é necessário possuir uma chave de API do OpenWeatherMap.

1. Crie uma conta no [OpenWeatherMap](https://openweathermap.org/).
2. Obtenha sua chave de API.
3. Configure a chave no arquivo `clima.js`, substituindo a referência atual por sua própria chave.

**Importante:** não publique sua chave de API diretamente em um repositório público. Para uma versão pública do projeto, utilize uma arquitetura que mantenha essa credencial fora do código disponibilizado ao navegador.

## Estrutura do projeto

```text
.
├── index.html
├── style.css
├── img/
│   └── clima.png
└── weather/
    ├── clima.html
    ├── clima.css
    └── clima.js
```

## Estado atual

O projeto disponibiliza a consulta das condições meteorológicas atuais de uma cidade. Recursos adicionais, como previsão para os próximos dias, não fazem parte da implementação atual.

---

Desenvolvido como projeto pessoal de desenvolvimento web, para o meu aprendizado
