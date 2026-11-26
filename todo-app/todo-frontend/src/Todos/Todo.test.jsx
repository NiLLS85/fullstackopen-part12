import { render, screen, fireEvent } from '@testing-library/react'
import Todo from './Todo'

describe('<Todo />', () => {
  test('muestra el texto de una tarea sin hacer y sus dos botones', () => {
    const todo = { _id: '1', text: 'Aprender Docker', done: false }
    render(<Todo todo={todo} onClickDelete={() => () => {}} onClickComplete={() => () => {}} />)

    expect(screen.getByText('Aprender Docker')).toBeInTheDocument()
    expect(screen.getByText('This todo is not done')).toBeInTheDocument()
    expect(screen.getByText('Delete')).toBeInTheDocument()
    expect(screen.getByText('Set as done')).toBeInTheDocument()
  })

  test('una tarea hecha no tiene el botón "Set as done"', () => {
    const todo = { _id: '2', text: 'Escribir código', done: true }
    render(<Todo todo={todo} onClickDelete={() => () => {}} onClickComplete={() => () => {}} />)

    expect(screen.getByText('This todo is done')).toBeInTheDocument()
    expect(screen.queryByText('Set as done')).toBeNull()
  })

  test('los botones llaman a sus funciones con la tarea', () => {
    const todo = { _id: '3', text: 'Probar los botones', done: false }
    const deleteTodo = vi.fn()
    const completeTodo = vi.fn()
    render(
      <Todo
        todo={todo}
        onClickDelete={(t) => () => deleteTodo(t)}
        onClickComplete={(t) => () => completeTodo(t)}
      />
    )

    fireEvent.click(screen.getByText('Set as done'))
    fireEvent.click(screen.getByText('Delete'))

    expect(completeTodo).toHaveBeenCalledWith(todo)
    expect(deleteTodo).toHaveBeenCalledWith(todo)
  })
})
