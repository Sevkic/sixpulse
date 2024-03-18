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
        }
    }
}
