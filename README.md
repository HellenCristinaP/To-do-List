# Para rodar localmente

Clone o repositório:

`git clone https://github.com/HellenCristinaP/To-do-List`

Execute o comando:

`npm run dev`

# Funcionalidade Principal

O usuário deve conseguir:
- [X] Adicionar uma nova tarefa
- [X] Marcar uma tarefa como concluída
- [X] Remover tarefas da lista
- [X] Filtrar tarefas (todas, concluídas, pendentes)

# Aplicação dos Recursos do Módulo

## Hooks

- [X] Utilizar useState para gerenciar o estado da lista
- [X] Utilizar useEffect para persistir dados no localStorage (opcional)
Context API
- [ ] Criar um contexto para gerenciar o estado global da lista - não usei para gerenciar estado global, usei para gerenciar nome de usuário
- [X] Utilizar useContext para acessar e atualizar o estado em diferentes componentes

## Hooks Customizados

- [X] Criar ao menos um hook customizado para encapsular lógica reutilizável
Exemplos: manipulação de localStorage, controle de input, filtros, etc.
Memoization
- [X] Utilizar useMemo ou React.memo para evitar renderizações desnecessárias
- [X] Aplicar em componentes como lista de tarefas ou filtros, se possível

# Tecnologias utilizadas
React, MockAPI, Vite