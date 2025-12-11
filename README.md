<h1 align="center">Healthjack</h1>

## ✋🏻 Pré-requisitos
- [Node.js](https://nodejs.org/en/)
- [Yarn](https://classic.yarnpkg.com/en/docs/install)


## 🔥 Instalação e execução em desenvolvimento
1. Faça um fork e clone o repositório.
2. Entre na pasta `cd health-jack`.
3. Rode o comando `yarn` para instalar as dependências.
4. No arquivo socket.tsx, localizado em client/src/context/, comente a linha que contem ```const { current: socket } = React.useRef(socketIoClient('/'));```, remova a mesma dos ```[]``` do ```useEffect``` logo abaixo e adicione no escopo global ```const socket = socketIoClient('/');```.
4. Execute o comando `yarn server:start:dev` para iniciar o backend em modo de desenvolvimento na porta 5000.
5. Em outro terminal execute o comando `yarn client:start:dev` para iniciar o frontend em modo de desenvolvimento na porta 3000.


## 🧪 Testes
### Executar os testes:
```sh
yarn client:test  #frontend
yarn server:test  #backend
yarn test         #frontend e backend

```
### Executar os testes em modo de monitoramento:
```sh
yarn client:test:watch  #frontend
yarn server:test:watch  #backend
```


## 🚀 Build e execução
```sh
yarn build  #Realiza o build do frontend e backend e o disponibiliza no diretório dist
yarn start  #Roda a aplicação e serve tanto o frontend quanto o backend na porta 5000
```
