package lt.techin.project.service;

import lt.techin.project.entity.Project;
import lt.techin.project.repository.ProjectRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProjectServiceImpl implements ProjectService {

    private final ProjectRepository projectRepository;

    public ProjectServiceImpl(ProjectRepository projectRepository) {
        this.projectRepository = projectRepository;
    }

    @Override
    public Project create(Project project) {
        return projectRepository.save(project);
    }

    @Override
    public List<Project> getAll() {
        return projectRepository.findAll();
    }

    @Override
    public Project getById(Long id) {
        return projectRepository.findById(id).orElseThrow(() -> new RuntimeException("Project doesn't found"));
    }

    @Override
    public Project update(Long id, Project project) {
        Project updated = projectRepository.findById(id).orElseThrow(() -> new RuntimeException("Project doesn't found"));
    updated.setName(project.getName());
    updated.setDescription(project.getDescription());
    updated.setStatus(project.getStatus());
    return projectRepository.save(updated);
    }

    @Override
    public void delete(Long id) {
        if (!projectRepository.existsById(id)) {
            throw new RuntimeException("Project not found");
        }
        projectRepository.deleteById(id);
    }
}
