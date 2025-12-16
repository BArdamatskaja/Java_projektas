package lt.techin.project.dto;

import lt.techin.project.entity.Project;

public class ProjectMapper {
    public static Project toEntity(ProjectRequestDto dto) {
        Project project = new Project();
        project.setName(dto.getName());
        project.setDescription(dto.getDescription());
        project.setStatus(dto.getStatus());
        return project;
    }

    public static ProjectResponseDto toDto(Project project) {
        ProjectResponseDto dto = new ProjectResponseDto();
        dto.setId(project.getId());
        dto.setName(project.getName());
        dto.setDescription(project.getDescription());
        dto.setStatus(project.getStatus().name());
        dto.setCreatedAt(project.getCreatedAt());
        return dto;
    }
}
