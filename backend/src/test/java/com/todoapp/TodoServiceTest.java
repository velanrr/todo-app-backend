package com.todoapp;

import com.todoapp.exception.TodoNotFoundException;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

import java.util.Arrays;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class TodoServiceTest {

    @Mock
    private TodoRepository todoRepository;

    @InjectMocks
    private TodoService todoService;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
    }

    // ─── getAllTodos ──────────────────────────────────────────────────────────

    @Test
    void getAllTodos_shouldReturnAllTodos() {
        Todo t1 = new Todo(); t1.setTitle("Task 1");
        Todo t2 = new Todo(); t2.setTitle("Task 2");
        when(todoRepository.findAll()).thenReturn(Arrays.asList(t1, t2));

        List<Todo> result = todoService.getAllTodos();

        assertEquals(2, result.size());
        verify(todoRepository, times(1)).findAll();
    }

    // ─── getTodoById ─────────────────────────────────────────────────────────

    @Test
    void getTodoById_shouldReturnTodo_whenExists() {
        Todo todo = new Todo();
        todo.setTitle("Existing Task");
        when(todoRepository.findById(1L)).thenReturn(Optional.of(todo));

        Todo result = todoService.getTodoById(1L);

        assertNotNull(result);
        assertEquals("Existing Task", result.getTitle());
    }

    @Test
    void getTodoById_shouldThrowTodoNotFoundException_whenNotExists() {
        when(todoRepository.findById(99L)).thenReturn(Optional.empty());

        assertThrows(TodoNotFoundException.class, () -> todoService.getTodoById(99L));
    }

    // ─── createTodo ──────────────────────────────────────────────────────────

    @Test
    void createTodo_shouldSaveAndReturnTodo() {
        Todo todo = new Todo();
        todo.setTitle("New Task");
        todo.setDescription("Details here");
        when(todoRepository.save(todo)).thenReturn(todo);

        Todo result = todoService.createTodo(todo);

        assertNotNull(result);
        assertEquals("New Task", result.getTitle());
        verify(todoRepository, times(1)).save(todo);
    }

    // ─── updateTodo ──────────────────────────────────────────────────────────

    @Test
    void updateTodo_shouldUpdateFields_whenExists() {
        Todo existing = new Todo();
        existing.setTitle("Old Title");
        existing.setDescription("Old Desc");
        existing.setCompleted(false);

        Todo updated = new Todo();
        updated.setTitle("New Title");
        updated.setDescription("New Desc");
        updated.setCompleted(true);

        when(todoRepository.findById(1L)).thenReturn(Optional.of(existing));
        when(todoRepository.save(any(Todo.class))).thenReturn(existing);

        Todo result = todoService.updateTodo(1L, updated);

        assertEquals("New Title", result.getTitle());
        assertEquals("New Desc", result.getDescription());
        assertTrue(result.isCompleted());
    }

    @Test
    void updateTodo_shouldThrowTodoNotFoundException_whenNotExists() {
        when(todoRepository.findById(99L)).thenReturn(Optional.empty());

        assertThrows(TodoNotFoundException.class,
                () -> todoService.updateTodo(99L, new Todo()));
    }

    // ─── deleteTodo ──────────────────────────────────────────────────────────

    @Test
    void deleteTodo_shouldCallDeleteById() {
        doNothing().when(todoRepository).deleteById(1L);

        todoService.deleteTodo(1L);

        verify(todoRepository, times(1)).deleteById(1L);
    }
}
