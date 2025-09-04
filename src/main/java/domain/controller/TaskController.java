package domain.controller;

import domain.entity.Task;
import domain.service.TaskService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

import static java.util.Objects.isNull;

@Controller
public class TaskController {
    private final TaskService taskService;

    public TaskController(TaskService taskService) {
        this.taskService = taskService;
    }

    @GetMapping("/")
    public String tasks(Model model,
                        @RequestParam(defaultValue = "0") int page,
                        @RequestParam(defaultValue = "10") int size) {

        Pageable pageable = PageRequest.of(page, size, Sort.by("id").ascending());
        Page<Task> taskPage = taskService.getAllTasks(pageable);

        model.addAttribute("tasks", taskPage.getContent());
        model.addAttribute("currentPage", page + 1);
        model.addAttribute("totalPages", taskPage.getTotalPages());
        model.addAttribute("size", size);
        model.addAttribute("realPage", page);

        return "tasks";
    }

    @PostMapping("/create")
    @ResponseBody
    public ResponseEntity<?> createTask(@RequestBody TaskInfo taskInfo) {
        try {
            Task task = taskService.createTask(taskInfo.description, taskInfo.status);
            return ResponseEntity.ok().body(Map.of("success", true, "task", task));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("success", false, "error", e.getMessage()));
        }
    }

    @PostMapping("/{ID}")
    public ResponseEntity<?> updateTask(@PathVariable("ID") Integer id,
                                        @RequestBody TaskInfo taskInfo) {
        try {
            Task task = taskService.updateTask(id, taskInfo.description, taskInfo.status);
            return ResponseEntity.ok().body(Map.of("success", true, "task", task));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("success", false, "error", e.getMessage()));
        }
    }

    @DeleteMapping("/{ID}")
    public ResponseEntity<?> deleteTask(@PathVariable("ID") Integer id) {
        Task task = taskService.deleteTask(id);
        if (isNull(task)) {
            throw new RuntimeException("Task not found");
        }
        return ResponseEntity.ok().build();
    }
}



