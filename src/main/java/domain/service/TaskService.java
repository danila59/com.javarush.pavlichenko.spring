package domain.service;


import domain.dao.TaskRepository;
import domain.entity.Task;
import domain.entity.Status;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;

import java.util.Optional;

import static java.util.Objects.isNull;
import static java.util.Objects.nonNull;


@Service
public class TaskService {

    private final TaskRepository taskRepository;

    public TaskService(TaskRepository taskRepository) {
        this.taskRepository = taskRepository;
    }

    public Page<Task> getAllTasks(Pageable pageable) {
        return taskRepository.findAllTasks(pageable);
    }

    public Task createTask(String description, Status status) {
        Task task = new Task();
        task.setDescription(description);
        task.setStatus(status);
        return taskRepository.save(task);
    }

    public Task updateTask(Integer id, String description, Status status) {
        Optional<Task> task = taskRepository.findById(id);

      if (task.isEmpty()) {
          return null;
      }

        boolean needUpdate = false;

        if (!StringUtils.isEmpty(description)) {
            task.get().setDescription(description);
            needUpdate = true;
        }

        if (nonNull(status)) {
            task.get().setStatus(status);
            needUpdate = true;
        }

        if (needUpdate) {
            taskRepository.save(task.get());
        }
        return task.get();
    }

    public Task deleteTask(Integer id) {
       Task task =  taskRepository.findById(id).orElse(null);
       if (isNull(task)) {
           return null;
       }
       taskRepository.delete(task);
       return task;
    }

}
