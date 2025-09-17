import Button from '@mui/joy/Button';
import FormControl from '@mui/joy/FormControl';
import FormLabel from '@mui/joy/FormLabel';
import Input from '@mui/joy/Input';
import Modal from '@mui/joy/Modal';
import ModalDialog from '@mui/joy/ModalDialog';
import DialogTitle from '@mui/joy/DialogTitle';
import DialogContent from '@mui/joy/DialogContent';
import Stack from '@mui/joy/Stack';
import { useState } from 'react';
import { IconPlus, IconX } from '@tabler/icons-react';
import inputData from '../constants';
import toast from 'react-hot-toast';

export default function FormModal({ setProjects }) {
    const [open, setOpen] = useState(false);
    const [input, setInput] = useState({
        name: "",
        description: "",
        link: ""
    })

    const handleChange = (e) => {
        setInput((prev) => ({
            ...prev,
            [e.target.name]: e.target.value
        }));
    }
    const handleSubmit = (e) => {
        e.preventDefault();
        if (input.name.trim() === "" || input.description.trim() === "" || input.link.trim() === "") {
            return toast.error("All fields required", {
                duration: 1700
            });
        }
        setProjects(prev => [...prev, {
            ...input,
            id: crypto.randomUUID(),
        }]);
        setOpen(false);
        toast.success("Project Added!");
        setInput({ name: "", description: "" });
    }

    return (
        <>
            <Button
                variant="outlined"
                color="neutral"
                onClick={() => setOpen(true)}
            >
                <IconPlus className='size-5 mr-2' />
                New project
            </Button>
            <Modal open={open} onClose={() => setOpen(false)}>
                <ModalDialog>
                    <IconX className='absolute right-3 top-3' onClick={() => setOpen(false)} />
                    <DialogTitle>Create New Project</DialogTitle>
                    <DialogContent>Fill in the information of the project.</DialogContent>
                    <form
                        onSubmit={handleSubmit}
                        className='mt-3'
                    >
                        <Stack spacing={2}>
                            {inputData.map((item) => (
                                <FormControl>
                                    <FormLabel htmlFor={item.label}
                                        className='capitalize'>{item.label}</FormLabel>
                                    <Input
                                        type={item.type}
                                        name={item.inputname}
                                        value={input[item.inputname]}
                                        onChange={handleChange}
                                    />
                                </FormControl>
                            ))}
                            <Button type="submit">Add Project</Button>
                        </Stack>
                    </form>
                </ModalDialog>
            </Modal>
        </>
    );
}
