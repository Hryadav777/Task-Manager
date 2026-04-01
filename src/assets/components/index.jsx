// --- Modules ---

import React, { createContext, useState } from 'react';

// --- Style Sheet --- 
import './index.css'

// --- Images ---
import logoImg from '../../../public/verify.png'
import handImg from '../../../public/waving-hand.png'

// --- Button Icons ---
import { PiUserCircleThin } from "react-icons/pi";
import { CiGrid41 } from "react-icons/ci";
import { GoChecklist } from "react-icons/go";
import { LuAlarmClockOff } from "react-icons/lu";
import { TbClockCheck } from "react-icons/tb";

// --- Components ---
import Task from './task.jsx'
import Form from './form.jsx'


// --- Context ---


function Home() {

    const TaskContext = createContext();

    const [showForm, setShowForm] = useState(false);
    const [taskList, setTaskList] = useState([]);
    const [editTaskList, setEditTaskList] = useState(null);
    const [editIndex, setEditIndex] = useState(null);
    const [task, setTask] = useState(true)

    function openForm() {
        setShowForm(true)
        setTask(true)
        setShowAllTask(false)
    }

    function closeForm() {
        setShowForm(false)
        setEditTaskList(null)
        setEditIndex(null)
    }

    // --- Get Form Data --- 
    function handleForm(e) {
        e.preventDefault()

        const title = e.target.title.value
        const dis = e.target.discription.value
        const priority = e.target.priority.value
        const dueDate = new Date(e.target.duedate.value)

        const formattedDate = dueDate.toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "long",
            year: "numeric"
        });

        const newTask = {
            title,
            dis,
            priority,
            dueDate: formattedDate,
            isCompleted: false,
        }

        if (editTaskList !== null && editIndex !== null) {
            // Edit mode: replace task at specific index
            const updated = [...taskList];
            updated[editIndex] = newTask;
            setTaskList(updated);
        } else {
            // Add new task
            setTaskList([...taskList, newTask]);
        }

        closeForm();
    }

    console.log(taskList)

    // --- Delete Task --- 
    function deleteTask(e, RemoveIndex) {
        e.preventDefault()

        const updateList = taskList.filter((_, index) => index !== RemoveIndex)
        setTaskList(updateList)
    }

    // --- Edit Task --- 
    function editTask(e, indexOntask) {
        setEditTaskList(taskList[indexOntask]);
        setEditIndex(indexOntask);
        openForm();
    }

    // --- Clear Form Button --- 
    function clearForm(e) {
        e.preventDefault()
        e.target.form.reset()
    }

    // --- Task completed Button ---

    function markComplete(index) {

        const updatedTasks = [...taskList];
        updatedTasks[index].isCompleted = !updatedTasks[index].isCompleted;
        setTaskList(updatedTasks);

    }

    // --- Filter Buttons --- 

    const [completedTask, setCompletedTask] = useState(false)
    const [showAllTask, setShowAllTask] = useState(false)
    const [pendingTask, setPendingTask] = useState(false)
    const [overdueTask, setOverDueTask] = useState(false)



    const showAllTaskFun = () => {
        setCompletedTask(false)
        setTask(false)
        setPendingTask(false)
        setOverDueTask(false)
        setShowAllTask(true)
    }
    const completedTaskFun = () => {
        setShowAllTask(false)
        setTask(false)
        setPendingTask(false)
        setOverDueTask(false)
        setCompletedTask(true)
    }
    const pendingTaskFun = () => {
        setShowAllTask(false)
        setTask(false)
        setCompletedTask(false)
        setOverDueTask(false)
        setPendingTask(true)
    }

    const overDueTaskFun = () => {

        setShowAllTask(false)
        setTask(false)
        setCompletedTask(false)
        setPendingTask(false)
        setOverDueTask(true)

    }


    return (

        <>

            <div className="main">
                <div className="top-bar">
                    <div className="logo-welcome-text">
                        <div className="logo-img"><img src={logoImg} alt="" /></div>
                        <div className="text">
                            <p className="welcome-text"><img src={handImg} alt="" />Welcome, Hariom!</p>
                            <p className="active-task">You have <span style={{ color: '#3DAEAF' }}>{taskList.length}</span> active task</p>
                        </div>
                    </div>

                    <div className="add-task-btn">
                        <button type="button" onClick={openForm}>Add New Task</button>
                    </div>

                    <div className="profile">
                        < PiUserCircleThin className='profile-icon' />
                    </div>
                </div>

                <div className='section2'>
                    <div className="side-bar-left">
                        <div className='btn-icons'>
                            <button className='all-tasks-btn'> <CiGrid41 className='btn-Lbar' onClick={showAllTaskFun} /> </button>
                            <button className='completed-tasks-btn'> <GoChecklist className='btn-Lbar' onClick={completedTaskFun} />  </button>
                            <button className='pending-tasks-btn'> <TbClockCheck className='btn-Lbar' onClick={pendingTaskFun} /> </button>
                            <button className='overdue-tasks-btn'> <LuAlarmClockOff className='btn-Lbar' onClick={overDueTaskFun} /> </button>
                        </div>
                    </div>

                    <div className="content-area">
                        <div className='content-heading'><h5 >Task</h5> </div>
                        <div className='task-cards'>


                            <Task
                                taskList={taskList}
                                deleteTask={deleteTask}
                                editTask={editTask}
                                task={task}
                                showAllTask={showAllTask}//btn
                                markComplete={markComplete}
                                completedTask={completedTask} //btn
                                pendingTask={pendingTask} //btn
                                overdueTask={overdueTask}
                            />
                            {
                                task && <div className='add-new-task' onClick={openForm}>Add New Task</div>
                            }

                            {taskList.length === 0 && (
                                <div className='noTaskMessage'>
                                    <p>NO TASK AVAILABLE</p>
                                </div>
                            )}

                        </div>

                        {showForm && (
                            <Form
                                closeForm={closeForm}
                                clearForm={clearForm}
                                handleForm={handleForm}
                                editTaskList={editTaskList}
                            />
                        )}
                    </div>
                </div>
            </div>
        </>
    )
}


export default Home;
