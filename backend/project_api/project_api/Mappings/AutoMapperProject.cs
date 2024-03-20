using AutoMapper;
using project_api.dto;
using project_api.Models;
using project_api.Models.DTOs;

namespace project_api.Mappings
{
    public class AutoMapperProject : Profile
    {
        public AutoMapperProject()
        {
            CreateMap<Project, ProjectDTO>()
            .ForMember(dest => dest.Status, opt => opt.MapFrom(src => src.Status.Name))
            .ReverseMap();

            CreateMap<AddProjectRequestDto, Project>().ReverseMap();
            CreateMap<ProjectRole,ProjectMembersInfoDto>()
                .ForMember(dest => dest.UserId, opt => opt.MapFrom(src => src.user.UserId))
                .ForMember(dest => dest.FirstName, opt => opt.MapFrom(src => src.user.FirstName))
                .ForMember(dest => dest.LastName, opt => opt.MapFrom(src => src.user.LastName))
                .ForMember(dest => dest.RoleName, opt => opt.MapFrom(src => src.RoleType.Name))
                .ForMember(dest => dest.ProfilePicture, opt => opt.MapFrom(src => src.user.ProfilePhotoPath))
                .ReverseMap();
        }
    }
}
