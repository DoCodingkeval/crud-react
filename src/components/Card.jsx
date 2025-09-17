import { Button, DialogActions, DialogContent, DialogTitle, Divider, FormControl, FormLabel, Input, Modal, ModalDialog, Stack } from '@mui/joy';
import { IconAlertTriangleFilled, IconEdit, IconExternalLink, IconTrashX, IconX } from '@tabler/icons-react'
import { useState } from 'react';
import inputData from '../constants';
import toast, { Toaster } from 'react-hot-toast';

const Card = ({ projects, setProjects }) => {
    const [open, setOpen] = useState("");
    const [edit, setEdit] = useState(null);
    const [input, setInput] = useState({
        name: "",
        description: "",
        link: ""
    })
    const handleDelete = (id) => {
        toast.success("Project Deleted!");
        setProjects(prev => prev.filter(item => item.id !== id));
        setOpen("");
    }

    const handleUpdate = (id) => {
        setOpen("edit");
        const updatedData = projects.find((item) => item.id === id);
        setEdit(id);
        if (updatedData) {
            setInput({
                name: updatedData.name,
                description: updatedData.description,
                link: updatedData.link
            })
        }
    }
    const handleSubmit = (e) => {
        e.preventDefault();

        if (edit) {
            setProjects(prev => prev.map(item => item.id === edit ? { ...item, ...input } : item));
            setOpen("");
            toast.success("Project Updated!");
        }
    }
    const handleChange = (e) => {
        setInput((prev) => ({
            ...prev,
            [e.target.name]: e.target.value
        }));
    }


    return (
        <div className='grid md:grid-cols-2 md:gap-x-5'>
            {projects.map((item) => (
                <div className='p-5 border border-neutral-300 bg-slate-50 rounded-md mt-6'>
                    <div className='flex items-center justify-between'>
                        <h2 className='font-semibold text-lg'>{item.name}</h2>
                        <div className='flex items-center gap-2.5'>
                            <IconEdit onClick={() => handleUpdate(item.id)} className='size-5 cursor-pointer hover:text-gray-600 transition-all duration-200' />
                            {open === "edit" &&
                                <Modal open={open}>
                                    <ModalDialog>
                                        <IconX className='absolute right-3 top-3' onClick={() => setOpen(false)} />
                                        <DialogTitle>Edit Project</DialogTitle>
                                        <DialogContent>Update your project information.</DialogContent>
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
                                                <Button type="submit">Update Project</Button>
                                            </Stack>
                                        </form>
                                    </ModalDialog>
                                </Modal>
                            }
                            <IconTrashX onClick={() => setOpen("delete")} className='size-5 cursor-pointer hover:text-red-600 transition-all duration-200' />
                            {open === "delete" && (
                                <Modal open={open}>
                                    <ModalDialog variant="outlined" role="alertdialog">
                                        <DialogTitle>
                                            <IconAlertTriangleFilled />
                                            Delete Project
                                        </DialogTitle>
                                        <Divider />
                                        <DialogContent>
                                            Are you sure you want to delete ?
                                        </DialogContent>
                                        <DialogActions>
                                            <Button variant="solid" color="danger" onClick={() => handleDelete(item.id)}>
                                                Delete Project
                                            </Button>
                                            <Button variant="plain" color="neutral" onClick={() => setOpen(false)}>
                                                Cancel
                                            </Button>
                                        </DialogActions>
                                    </ModalDialog>
                                </Modal>
                            )}

                        </div>
                    </div>
                    <p className='text-sm mt-3'>{item.description}</p>
                    <a href={item.link} target='_blank'><IconExternalLink className='size-5 mt-4 hover:-translate-y-1 hover:scale-110 transition-all duration-300'/></a>
                </div>
            ))}
        </div>
    )
}

export default Card
