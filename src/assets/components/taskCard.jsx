import { useState } from 'react';
import './task.css'
import { MdDelete } from "react-icons/md";
import { MdModeEdit } from "react-icons/md";


function TaskCard({ task, deleteTask, editTask, index, markComplete }) {




    return (
        <>
            <div key={index} className="task-card">
                <div className="mainData">
                    <strong>{task.title}</strong>
                    <p>{task.dis}</p>
                </div>
                <div className="metaData">
                    <div className="metaData-tesk">
                        <p>{task.dueDate}</p>
                        <p
                            style={{
                                color:
                                    task.priority === "High"
                                        ? "red"
                                        : task.priority === "Midium"
                                            ? "orange"
                                            : task.priority === "Low"
                                                ? "green"
                                                : "black"
                            }}

                        >{task.priority}</p>

                    </div>

                    <div className="btn-icons-task">
                        <input type="checkbox" checked={task.isCompleted} onChange={() => markComplete(index)} ></input>
                        <button><MdModeEdit onClick={(e) => editTask(e, index)} /></button>
                        <button> <MdDelete onClick={(e) => deleteTask(e, index)} /></button>
                    </div>

                </div>

            </div>
        </>
    );
}

export default TaskCard;