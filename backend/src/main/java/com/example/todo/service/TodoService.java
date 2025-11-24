package com.example.todo.service;

import com.example.todo.model.Todo;
import com.example.todo.repository.TodoRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TodoService {
    private final TodoRepository repo;

    public TodoService(TodoRepository repo) { this.repo = repo; }

    public List<Todo> findAll() { return repo.findAll(); }

    public Todo create(Todo t) { return repo.save(t); }

    public Todo update(Long id, Todo t) {
        return repo.findById(id).map(existing -> {
            existing.setTitle(t.getTitle());
            existing.setCompleted(t.isCompleted());
            return repo.save(existing);
        }).orElseGet(() -> { t.setId(id); return repo.save(t); });
    }

    public void delete(Long id) { repo.deleteById(id); }
}
