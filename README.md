# Major dos Amigos — online

Leilão de CS2 pra jogar com os amigos pela internet.

## Como se joga
1. **Leilão relâmpago (uns 2 min):** a cada rodada aparecem até 6 jogadores. Cada técnico escolhe **um** e dá um **lance secreto**. Quando todos mandam (ou em 12 s), os lances são revelados: o maior leva e paga o que ofereceu. O modo clássico (um por vez, lance aberto) continua no saguão.
2. **Escalação rápida:** estilo do time, capitão e AWP valem pra todos os mapas. Quem quiser ajusta mapa por mapa.
3. **Partida com cartas:** antes de cada round, cada técnico escolhe uma carta em segredo (6 s). TR: Rush A/B, Exec A/B ou Default. CT: Stack A/B, Agressivo ou Retake. Entrar no bomb vazio dá vantagem ao TR; entrar no stack, ao CT. A carta de cada um aparece depois do round.
4. **Formato:** com 5 ou mais times, suíço de 3 rodadas (ninguém repete adversário; com número ímpar, um folga e ganha a vitória). Depois, semifinais, final e disputa de 3º, juntas.
5. **Palpites e ranking:** em séries que não são suas, dá pra palpitar no vencedor antes de começar. O ranking da sala soma colocação (10/6/4/1) + palpites certos e atravessa vários Majors.

## Como funciona
- **O jogo roda no servidor.** Leilão, veto e partidas acontecem lá. Cada navegador só manda as próprias jogadas e mostra o que o servidor manda. Ninguém precisa deixar a aba aberta pros outros jogarem.
- **Partidas simultâneas.** O Major é dividido em rodadas: em cada uma, todo time joga uma série, e todas as séries da rodada acontecem ao mesmo tempo. Com número ímpar de times, um folga por rodada. Depois vêm as semifinais (juntas) e a final.
- **Nada espera ninguém.** Cada etapa tem prazo e anda sozinha:
  - rodada: começa em 90 s na primeira e 20 s nas seguintes, ou na hora, se todos da rodada clicarem em "Estou pronto";
  - veto: 30 s por vez; se o prazo acabar, o técnico automático escolhe;
  - mapa: começa 25 s depois do veto, ou quando os dois clicarem em pronto;
  - round decisivo e tempo técnico: têm cronômetro;
  - séries só de bots: terminam na hora quando as dos humanos acabam.
- **Quem criou a sala só configura o saguão** (regras, bots, começar o leilão). Se essa pessoa sair, outra que estiver conectada passa a configurar. Depois que o leilão começa, todos são iguais. Ninguém pausa nem acelera a partida dos outros: a velocidade é uma só pra sala toda e escolhida no saguão.
- **Sem trapaça pelo F12:** o servidor não manda a tática do adversário, a escolha escondida do round decisivo, o lance máximo dos bots, a ordem dos próximos lotes nem o resultado do round antes de ele terminar de passar na tela.
- **Senha da sala (opcional):** quem cria escolhe; os amigos digitam pra entrar. O "Meu link" troca de código a cada uso, então um link vazado para de valer.
- **Modo teste:** ligado no saguão, dá a quem configura a sala atalhos pra completar o leilão, começar ou simular rodadas e ir direto ao campeão.
- **Rápido:** o lance aparece na hora pra quem deu; o servidor responde na mesma hora e só manda o que mudou (cerca de 3 KB/s por jogador no leilão).

## Quem cai ou some
- **No leilão:** quem cai ou fica 2 min sem mexer passa os lotes automaticamente; depois de 5 min, o bot dá os lances até a pessoa voltar. Na segunda volta da fila, o lote sem lance vai por $1 pra quem mais precisa, então o leilão sempre termina.
- **No Major:** os prazos cobrem quem está fora.
- **Pra voltar:** o mesmo navegador volta sozinho pro mesmo time (até com F5). Pra continuar em outro aparelho, use **Meu link** na barra da sala. Ele é pessoal: não mande pra ninguém.
- **Quem entra depois do leilão começar** assiste.
- **Sala vazia fica parada:** os prazos esperam alguém voltar.

## Rodar no seu PC
```
npm install
npm start
```
Abra http://localhost:3000

## Teste automático
```
npm test
```
Roda um campeonato inteiro sem navegador (leilão com gente caindo, rodadas simultâneas, disputa de 3º, campeão) e confere o que cada jogador pode ver.

## Publicar no Render
1. Em render.com: **New → Web Service** com o repositório. Build `npm ci --omit=dev`, Start `npm start`.
2. Em **Environment**, crie `SENHA` com uma senha do servidor. O link do Render é público, então a senha impede estranhos de entrar.
3. As salas ficam salvas em `data/rooms.json` (ou no caminho de `DATA_FILE`) e voltam se o servidor reiniciar. No plano grátis do Render o disco é apagado a cada deploy. Pra guardar as salas entre deploys, use um disco persistente e aponte `DATA_FILE` pra ele.
4. O plano grátis dorme depois de 15 min sem uso; a primeira abertura pode demorar ~1 min.

## Limites
- Até 8 técnicos por sala e até 40 pessoas conectadas (o resto assiste).
- Até 300 salas no servidor.
- Criar sala e tentar entrar têm limite por IP.
- Uma sala sem ninguém é apagada depois de 1 dia.

## Onde fica cada coisa
- `server.js`: salas, conexões, envio do estado pra cada jogador e gravação em disco.
- `server/engine.js`: carrega o `public/js/game.js` dentro do Node, então as regras são as mesmas do jogo local.
- `server/rules.js`: regras da sala online (rodadas simultâneas, prazos, validação das jogadas, o que cada jogador pode ver).
- `public/online.js`: tela de entrada e a camada que manda as jogadas e desenha o estado do servidor.
- `public/js/game.js`: o jogo (leilão, escalação, veto, partida e telas). "Jogar só neste aparelho" usa só ele, sem internet.
- `public/css/tokens.css`: o sistema visual. `screens.css` são as telas; `glass.css` é o fundo vivo e o vidro; `layout.css` é a densidade e a simetria (última camada). `base.css`, `remaster.css` e `glassfx.css` são o que sobrou das versões antigas.
- `public/img/`: fotos dos jogadores, logos dos times e arte dos mapas.
- Fotos enviadas ficam só no navegador de quem enviou.
