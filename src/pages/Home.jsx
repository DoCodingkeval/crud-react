import { useEffect, useState } from "react";
import Card from "../components/Card"
import FormModal from "../components/Modal"
import { Toaster } from "react-hot-toast";

const Home = () => {
    const [projects, setProjects] = useState([]);
    useEffect(() => {
        const project = localStorage.getItem("projectData");
        if (project) {
            setProjects(JSON.parse(project));
        }
    }, []);


    useEffect(() => {
        if (localStorage.length > 0) {
            localStorage.setItem("projectData", JSON.stringify(projects));
        }
    }, [projects]);

    return (
        <section className='h-screen w-full p-5 max-w-4xl mx-auto'>
            <Toaster />
            <h1 className="font-semibold text-2xl text-neutral-900">Project Manager</h1>
            <p className="text-neutral-700 font-medium text-sm mb-4">Organize and track your projects efficiently</p>
            <FormModal setProjects={setProjects} />
            <Card projects={projects} setProjects={setProjects} />
        </section>
    )
}

export default Home
