
import react, { useEffect, useState } from 'react';

import { Box, Button, TextField, Typography, Alert, InputLabel, MenuItem, FormControl, Select, InputAdornment, inputBaseClasses } from '@mui/material';
import '../Styles/TaskItem.css';
import TaskList from './TaskList';

import { v4 as uuidv4 } from 'uuid';


function TaskItem() {

    const [title, setTitle] = useState("");
    const [notes, setNotes] = useState("");
    const [dueAt, setDueAt] = useState("");
    const [repeatEvery, setRepeatEvery] = useState("");
    const [completed, setCompleted] = useState("");
    const [data, setData] = useState([]);

    const [error, setError] = useState(false);
    const [success, setSuccess] = useState(false);
    const handleChangeCompleted = (event) => {
        setCompleted(event.target.value);
    };

    const handleChangedueAt = (event) => {
        setDueAt(event.target.value);
    };
    const handleChangeTitle = (event) => {
        setTitle(event.target.value);
    };
    const handleChangeNotes = (event) => {
        setNotes(event.target.value);
    };

    const handleChangeRepeatEvery = (event) => {
        setRepeatEvery(event.target.value);
    };

    const deleteTask = (id) => {
        console.log(id)

        let filterData = data.filter((item) => {
            return item.id !== id;
        })
        setData(filterData);
        localStorage.setItem("data", JSON.stringify(filterData));

    }


    useEffect(() => {
        let taskData = JSON.parse(localStorage.getItem("data"));
        setData(taskData);
    }, [])
    const handleSubmit = () => {
        if (title && notes && completed) {
            const now = new Date();
            const data = JSON.parse(localStorage.getItem("data"));
            if (data) {
                data.push({
                    id: uuidv4(),
                    title: title,
                    notes: notes,
                    dueAt: dueAt,
                    repeatEvery,
                    completed,
                    createdAt: now.toLocaleTimeString(),
                    updatedAt: now.toLocaleTimeString()
                })
                localStorage.setItem("data", JSON.stringify(data))

                setData(data);
            }

            else {
                let data = [{
                    id: uuidv4(),
                    title: title,
                    notes: notes,
                    dueAt: dueAt,
                    repeatEvery,
                    completed,
                    createdAt: now.toLocaleTimeString(),
                    updatedAt: now.toLocaleTimeString()
                }]
                localStorage.setItem("data", JSON.stringify(data))
                setData(data);
            }

            setTitle("");
            setNotes("");
            setDueAt("");
            setRepeatEvery("");
            setCompleted("");
            setSuccess(true);
            setTimeout(() => {
                setSuccess(false);
            }, 3000)
        }
        else {
            setError(true);
            setTimeout(() => {
                setError(false);
            }, 3000)
        }
    }



    return <>
        <Box className='main-box'>
            {
                error &&
                <Alert severity="error">
                    Please fill all the fields ...
                </Alert>
            }
            {
                success &&
                <Alert severity="success">
                    You have successfully add your task in your system.
                </Alert>
            }
            <Box className='child-box' >
                <Typography>
                    Title <span className='imp-css'>
                        *
                    </span>
                </Typography>
                <TextField placeholder='Title' className='texfield-css' value={title} label="Title"
                    variant="standard" onChange={(e) => {
                        handleChangeTitle(e)
                    }} />
            </Box>
            <Box className='child-box'>

                <Typography>
                    Notes <span className='imp-css'>
                        *
                    </span>
                </Typography>
                <TextField placeholder='Notes' className='texfield-css' value={notes} label="Notes"
                    variant="standard" onChange={(e) => {
                        handleChangeNotes(e)
                    }} />
            </Box>
            <Box className='child-box'>

                <Typography>
                    dueAt <span className='optional-css'>
                        ( optional )
                    </span>
                </Typography>

                <TextField
                    id="standard-suffix-shrink"
                    label="dueAt"
                    variant="standard"
                    placeholder='dueAt' value={dueAt} className='texfield-css'
                    onChange={(e) => {
                        handleChangedueAt(e)
                    }} />
            </Box>
            <Box className='child-box'>
                <Typography>
                    repeatEvery <span className='optional-css'>
                        ( optional )
                    </span>
                </Typography>
                <TextField
                    id="standard-suffix-shrink"
                    label="repeatEvery"
                    variant="standard"

                    slotProps={{
                        htmlInput: {
                            sx: { textAlign: 'right' },
                        },
                        input: {
                            endAdornment: (
                                <InputAdornment
                                    position="end"
                                    sx={{
                                        alignSelf: 'flex-end',
                                        margin: 0,
                                        marginBottom: '5px',
                                        opacity: 0,
                                        pointerEvents: 'none',
                                        [`[data-shrink=true] ~ .${inputBaseClasses.root} > &`]: {
                                            opacity: 1,
                                        },
                                    }}
                                >
                                    Minutes
                                </InputAdornment>
                            ),
                        },
                    }}
                    placeholder='repeatEvery' className='texfield-css' value={repeatEvery} onChange={(e) => {
                        handleChangeRepeatEvery(e)
                    }} />

            </Box>
            <Box className='child-box'>
                <Typography>
                    completed <span className='imp-css'>
                        *
                    </span>
                </Typography>
                <FormControl fullWidth className='texfield-css' variant="standard" >
                    <InputLabel id="demo-simple-select-label">completed</InputLabel>
                    <Select
                        labelId="demo-simple-select-label"
                        id="demo-simple-select"
                        value={completed}
                        label="Completed"
                        onChange={handleChangeCompleted}
                    >
                        <MenuItem value={"yes"}>Yes</MenuItem>
                        <MenuItem value={"No"}>No</MenuItem>
                    </Select>
                </FormControl>
            </Box>
            <Button variant="contained" onClick={() => {
                handleSubmit()
            }}>Submit</Button>

        </Box>
        <TaskList taskData={data} deleteTask={deleteTask} />

    </>
}

export default TaskItem;