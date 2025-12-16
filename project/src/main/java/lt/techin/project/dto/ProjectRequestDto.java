package lt.techin.project.dto;
import jakarta.validation.constraints.NotNull;
import lt.techin.project.entity.ProjectStatus;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;

public class ProjectRequestDto {
    @Getter
    @Setter
    @NotBlank(message = "Name is required")
    @Size(min = 3, message = "Name must be at least 3 characters")
    private String name;

    @Getter
    @Setter
    @Size(max = 500, message = "Description can be at most 500 characters")
    private String description;

    @Getter
    @Setter
    @NotNull(message = "Status is required")
    private ProjectStatus status;

}
