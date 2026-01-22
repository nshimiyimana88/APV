import { Project } from "@shared/schema";
import { ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Dialog>
      <motion.div
        whileHover={{ y: -8 }}
        className="group bg-card rounded-2xl overflow-hidden shadow-lg border border-border/50 hover:shadow-xl hover:border-primary/20 transition-all duration-300 flex flex-col h-full"
      >
        <div className="relative overflow-hidden aspect-[4/3]">
          <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors z-10" />
          <img
            src={project.imageUrl}
            alt={project.title}
            className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
          />
          <div className="absolute top-4 left-4 z-20">
            <span className="px-3 py-1 bg-white/90 backdrop-blur text-primary text-xs font-bold uppercase tracking-wider rounded-full shadow-sm">
              {project.category}
            </span>
          </div>
        </div>
        
        <div className="p-6 flex flex-col flex-grow">
          <h3 className="font-display text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
            {project.title}
          </h3>
          <p className="text-muted-foreground text-sm leading-relaxed mb-6 flex-grow line-clamp-3">
            {project.description}
          </p>
          
          <div className="mt-auto">
            <DialogTrigger asChild>
              <button className="inline-flex items-center text-sm font-semibold text-primary hover:text-secondary transition-colors">
                Learn more <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </button>
            </DialogTrigger>
          </div>
        </div>
      </motion.div>

      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="mb-6 rounded-2xl overflow-hidden shadow-xl">
            <img
              src={project.imageUrl}
              alt={project.title}
              className="w-full h-auto max-h-[500px] object-cover"
            />
          </div>
          <DialogTitle className="font-display text-3xl md:text-4xl mb-4 text-primary">{project.title}</DialogTitle>
          <div className="mb-6">
            <span className="px-4 py-1.5 bg-primary/10 text-primary text-sm font-bold uppercase tracking-wider rounded-full">
              {project.category}
            </span>
          </div>
          <DialogDescription className="text-lg text-foreground/90 leading-relaxed whitespace-pre-wrap text-left">
            {project.description}
          </DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
}
