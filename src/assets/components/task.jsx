
import TaskCard from './taskCard';

function Task({ task, taskList, deleteTask, editTask, markComplete, completedTask, showAllTask, pendingTask, overdueTask }) {

    const completedTaskList = () => {
        return taskList.filter(task => task.isCompleted);
    };


    const today = new Date();
    today.setHours(0, 0, 0, 0); // Reset time to 00:00

    const pendingTaskList = ()=>{
         return taskList.filter(task => task.isCompleted === false);
    };


    const overdueTaskList = () => taskList.filter(task => {
        const due = new Date(task.dueDate);
        due.setHours(0, 0, 0, 0);
        return (due <= today && task.isCompleted === false);
    });






    return (

        <>
            {task && taskList.map((task, index) =>

                <TaskCard
                    task={task}
                    deleteTask={deleteTask}
                    editTask={editTask}
                    index={index}
                    key={index}
                    markComplete={markComplete}
                />)}

            {showAllTask && taskList.map((task, index) =>

                <TaskCard
                    task={task}
                    deleteTask={deleteTask}
                    editTask={editTask}
                    index={index}
                    key={index}
                    markComplete={markComplete}

                />)}

            {completedTask && completedTaskList().map((task, index) => (
                <TaskCard
                    task={task}
                    deleteTask={deleteTask}
                    editTask={editTask}
                    index={index}
                    key={index}
                    markComplete={markComplete}
                />
            ))}
            {pendingTask && pendingTaskList().map((task, index) => (
                <TaskCard
                    task={task}
                    deleteTask={deleteTask}
                    editTask={editTask}
                    index={index}
                    key={index}
                    markComplete={markComplete}
                />
            ))}

            {overdueTask && overdueTaskList().map((task, index) => (
                <TaskCard
                    task={task}
                    deleteTask={deleteTask}
                    editTask={editTask}
                    index={index}
                    key={index}
                    markComplete={markComplete}
                />
            ))}

        </>
    );
}

export default Task;
