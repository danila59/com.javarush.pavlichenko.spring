document.addEventListener('DOMContentLoaded', function () {
    // Form submission for creating a task

    document.getElementById('createForm').addEventListener('submit', async function (e) {
        e.preventDefault();

        const description = document.getElementById('description').value;
        const status = document.getElementById('status').value;

        try {
            const response = await fetch(`${getBaseUrl()}/create`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    description: description,
                    status: status
                })
            });

            if (response.ok) {
                window.location.reload();
            } else {
                alert('Failed to create task');
            }
        } catch (error) {
            console.error('Error:', error);
            alert('Error creating task');
        }
    });

    // Delete task functionality
    document.querySelectorAll('.delete-btn').forEach(button => {
        button.addEventListener('click', async function () {
            const taskId = this.getAttribute('data-id');

            if (confirm('Are you sure you want to delete this task?')) {
                try {
                    const response = await fetch(`${getBaseUrl()}/${taskId}`, {
                        method: 'DELETE'
                    });

                    if (response.ok) {
                        window.location.reload();
                    } else {
                        alert('Failed to delete task');
                    }
                } catch (error) {
                    console.error('Error:', error);
                    alert('Error deleting task');
                }
            }
        });
    });

    // Edit task functionality
    document.querySelectorAll('.edit-btn').forEach(button => {
        button.addEventListener('click', function () {
            const taskId = this.getAttribute('data-id');
            const taskElement = this.closest('.task');
            const descriptionElement = taskElement.querySelector('.task-description');
            const statusElement = taskElement.querySelector('.task-status');

            // Добавляем анимацию
            taskElement.style.animation = 'pulse 0.5s';
            setTimeout(() => taskElement.style.animation = '', 500);

            // Создаем модальное окно вместо prompt
            const modal = document.createElement('div');
            modal.style.position = 'fixed';
            modal.style.top = '50%';
            modal.style.left = '50%';
            modal.style.transform = 'translate(-50%, -50%)';
            modal.style.backgroundColor = 'white';
            modal.style.padding = '20px';
            modal.style.borderRadius = '5px';
            modal.style.boxShadow = '0 0 10px rgba(0,0,0,0.3)';
            modal.style.zIndex = '1000';

            // Поле для описания
            const descLabel = document.createElement('label');
            descLabel.textContent = 'Description:';
            const descInput = document.createElement('input');
            descInput.type = 'text';
            descInput.value = descriptionElement.textContent;
            descInput.style.margin = '10px 0';
            descInput.style.width = '100%';
            descInput.style.padding = '5px';

            // Выпадающий список для статуса
            const statusLabel = document.createElement('label');
            statusLabel.textContent = 'Status:';
            const statusSelect = document.createElement('select');
            statusSelect.style.margin = '10px 0';
            statusSelect.style.width = '100%';
            statusSelect.style.padding = '5px';

            ['PAUSED', 'IN_PROGRESS', 'DONE'].forEach(status => {
                const option = document.createElement('option');
                option.value = status;
                option.textContent = status.replace('_', ' ');
                if (status === statusElement.textContent.replace(' ', '_').toUpperCase()) {
                    option.selected = true;
                }
                statusSelect.appendChild(option);
            });

            // Кнопки
            const buttonContainer = document.createElement('div');
            buttonContainer.style.display = 'flex';
            buttonContainer.style.justifyContent = 'space-between';
            buttonContainer.style.marginTop = '10px';

            const cancelBtn = document.createElement('button');
            cancelBtn.textContent = 'Cancel';
            cancelBtn.onclick = () => document.body.removeChild(modal);

            const saveBtn = document.createElement('button');
            saveBtn.textContent = 'Save';
            saveBtn.onclick = () => {
                const newDescription = descInput.value.trim();
                const newStatus = statusSelect.value;

                if (!newDescription) {
                    alert('Description cannot be empty');
                    return;
                }

                fetch(`${getBaseUrl()}/${taskId}`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        description: newDescription,
                        status: newStatus
                    })
                }).then(response => {
                    if (response.ok) {
                        window.location.reload();
                    } else {
                        alert('Failed to update task');
                    }
                }).catch(error => {
                    console.error('Error:', error);
                    alert('Error updating task');
                });

                document.body.removeChild(modal);
            };

            // Собираем модальное окно
            buttonContainer.appendChild(cancelBtn);
            buttonContainer.appendChild(saveBtn);

            modal.appendChild(descLabel);
            modal.appendChild(document.createElement('br'));
            modal.appendChild(descInput);
            modal.appendChild(document.createElement('br'));
            modal.appendChild(statusLabel);
            modal.appendChild(document.createElement('br'));
            modal.appendChild(statusSelect);
            modal.appendChild(buttonContainer);

            // Добавляем затемнение фона
            const overlay = document.createElement('div');
            overlay.style.position = 'fixed';
            overlay.style.top = '0';
            overlay.style.left = '0';
            overlay.style.width = '100%';
            overlay.style.height = '100%';
            overlay.style.backgroundColor = 'rgba(0,0,0,0.5)';
            overlay.style.zIndex = '999';
            overlay.onclick = () => {
                document.body.removeChild(overlay);
                document.body.removeChild(modal);
            };

            document.body.appendChild(overlay);
            document.body.appendChild(modal);
            descInput.focus();
        });
    });
    function getBaseUrl() {

        let currentUrl = window.location.href.split('?')[0];
        if (currentUrl.endsWith('/')) {
            currentUrl = currentUrl.slice(0, -1);
        }

        const appPath = '/com.javarush.pavlichenko.spring-1.0-SNAPSHOT';
        if (currentUrl.includes(appPath)) {
            return appPath;
        }

        return '';
    }
});