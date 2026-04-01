import './form.css';
import { useEffect, useState } from 'react';

function Form({ closeForm, clearForm, handleForm, editTaskList }) {
  const [title, setTitle] = useState('');
  const [discription, setDiscription] = useState('');
  const [priority, setPriority] = useState('');
  const [duedate, setDueDate] = useState('');

  useEffect(() => {
    if (editTaskList) {
      setTitle(editTaskList.title || '');
      setDiscription(editTaskList.dis || '');
      setPriority(editTaskList.priority || '');
      if (editTaskList.dueDate) {
        const parts = editTaskList.dueDate.split(' ');
        const date = new Date(`${parts[1]} ${parts[0]} ${parts[2]}`);
        const iso = date.toISOString().split('T')[0];
        setDueDate(iso);
      }
    } else {
      // reset when adding new
      setTitle('');
      setDiscription('');
      setPriority('');
      setDueDate('');
    }
  }, [editTaskList]);

  return (
    <div className="form-container">
      <div className='form-head'>
        <h3>{editTaskList ? "Edit Task" : "Add Task"}</h3>
        <button className="close-btn" onClick={closeForm}>✖</button>
      </div>

      <form onSubmit={handleForm}>
        <div className='title'>
          <label htmlFor="title-field">Title</label>
          <input
            type="text"
            name="title"
            placeholder="Title..."
            required
            id='title-field'
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div className='discription'>
          <label htmlFor="Discription-field">Discription</label>
          <textarea
            name="discription"
            placeholder="Describe........"
            required
            rows={4}
            id='Discription-field'
            value={discription}
            onChange={(e) => setDiscription(e.target.value)}
          />
        </div>

        <div className='priority'>
          <label htmlFor="priority-field">Select Priority</label>
          <select
            name="priority"
            id="priority-field"
            className='priority-field'
            value={priority}
            required
            onChange={(e) => setPriority(e.target.value)}
          >
            <option value="">--Select--</option>
            <option value="Low">Low</option>
            <option value="Midium">Midium</option>
            <option value="High">High</option>
          </select>
        </div>

        <div className='due-date'>
          <label htmlFor="due-date-field">Due Date</label>
          <input
            type="date"
            id='due-date-field'
            className='due-date-field'
            name='duedate'
            value={duedate}
            required
            onChange={(e) => setDueDate(e.target.value)}
          />
        </div>

        <div className='form-btns'>
          <button type="submit">{editTaskList ? "Update" : "Add"}</button>
          <button type="button" onClick={clearForm}>Clear</button>
        </div>
      </form>
    </div>
  );
}

export default Form;
