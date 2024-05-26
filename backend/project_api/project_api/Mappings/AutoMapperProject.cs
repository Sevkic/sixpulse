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
            CreateMap<ProjectRole, ProjectDTO>()
            .ForMember(dest => dest.Status, opt => opt.MapFrom(src => src.project.Status.Name))
            .ForMember(dest => dest.name, opt => opt.MapFrom(src => src.project.name))
            .ForMember(dest => dest.deadline, opt => opt.MapFrom(src => src.project.deadline))
            .ForMember(dest => dest.description, opt => opt.MapFrom(src => src.project.description))
            .ForMember(dest => dest.startline, opt => opt.MapFrom(src => src.project.startline))
            .ForMember(dest => dest.Leaders, opt => opt.MapFrom(src => new List<UserProfile>
            {
                new UserProfile
                {
                    CreatorId = src.user.UserId,
                    profilePicture = src.user.ProfilePhotoPath
                }
            }))
            .ReverseMap();

            //CreateMap<AddProjectRequestDto, Project>()
            //    .ForMember(dest => dest.parent, opt => opt.MapFrom(src => new Project { Id = (long)src.parentId })); // Kreiranje novog objekta Project sa postavljenim Id-om iz parentId
            //CreateMap<Project, AddProjectRequestDto>()
            //    .ForMember(dest => dest.parentId, opt => opt.MapFrom(src => src.parent.Id)); // Pristupanje Id svojstvu unutar objekta parent
            CreateMap<AddProjectRequestDto, Project>();
            CreateMap<UpdateProjectDto, Project>().ReverseMap();
            CreateMap<Project, ProjectDTO>()
                .ForMember(dest => dest.Status, opt => opt.MapFrom(src => src.Status.Name))
                .ForMember(dest => dest.StatusId, opt => opt.MapFrom(src => src.Status.Id))
                .ReverseMap();


            CreateMap<Project, ReturnSingleProjectDto>()
                .ForMember(dest => dest.Status, opt => opt.MapFrom(src => src.Status.Name))
                .ReverseMap();


            CreateMap<ProjectRole,ProjectMembersInfoDto>()
                .ForMember(dest => dest.UserId, opt => opt.MapFrom(src => src.user.UserId))
                .ForMember(dest => dest.FirstName, opt => opt.MapFrom(src => src.user.FirstName))
                .ForMember(dest => dest.LastName, opt => opt.MapFrom(src => src.user.LastName))
                .ForMember(dest => dest.RoleName, opt => opt.MapFrom(src => src.RoleType.Name))
                .ForMember(dest => dest.ProfilePicture, opt => opt.MapFrom(src => src.user.ProfilePhotoPath))
                .ReverseMap();

            CreateMap<Project, GanttGroupDto>()
                .ForMember(dest => dest.title, opt => opt.MapFrom(src => src.name))
                .ReverseMap();
        }
    }
}
