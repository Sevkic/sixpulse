using AutoMapper;
using project_api.Models;
using project_api.Models.DTOs;

namespace project_api.Mappings
{
    public class AutoMapperTask : Profile
    {
        public AutoMapperTask()
        {
            CreateMap<Models.Task, TaskDto>()
                .ForMember(dest => dest.Project, opt => opt.MapFrom(src => src.Project.name))
                .ForMember(dest => dest.Status, opt => opt.MapFrom(src => src.Status.Name))
                .ForMember(dest => dest.Points, opt => opt.MapFrom(src => src.Points))
                .ForMember(dest => dest.Description, opt => opt.MapFrom(src => src.Description));

            CreateMap<TaskDto, Models.Task>()
                .ForMember(dest => dest.Project, opt => opt.Ignore())
                .ForMember(dest => dest.Status, opt => opt.Ignore())
                .ForMember(dest => dest.Points, opt => opt.MapFrom(src => src.Points))
                .ForMember(dest => dest.Description, opt => opt.MapFrom(src => src.Description));
        }
    }
}
