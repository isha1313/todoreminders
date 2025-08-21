import { Typography, Box } from "@mui/material";
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import DeleteIcon from '@mui/icons-material/Delete';
import { useEffect, useState } from "react";
function TaskList({ taskData, deleteTask }) {

    const [data, setData] = useState([]);

    useEffect(() => {
        setData(taskData)
    }, [taskData])


    return <>
        <Box className="listItem-css">

            {
                data ? data.map((item) => {
                    let { createdAt, completed, notes, title, id } = item;
                    return <Box className='list-main-box'>
                        <Box className='list-child-box'>
                            <Typography className="title-css">
                                {title}
                            </Typography>
                            <Typography className="createdAt-css">
                                {createdAt} {completed ? <CheckCircleIcon className="completed-css" /> : <CancelIcon className="imcompleted-css" />}
                            </Typography>
                        </Box>
                        <Box className='list-child-box'>
                            <Typography>
                                {notes}
                            </Typography>
                            <Box className="createdAt-css">
                                <DeleteIcon onClick={() => {
                                    deleteTask(id)
                                }} />
                            </Box>
                        </Box>
                    </Box>
                })
                    :
                    <Typography>
                        No data Present
                    </Typography>
            }
        </Box>
    </>
}

export default TaskList;