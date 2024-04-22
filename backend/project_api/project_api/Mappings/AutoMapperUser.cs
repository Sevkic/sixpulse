using AutoMapper;
using project_api.dto;
using project_api.Models;

namespace project_api.Mappings
{
    public class AutoMapperUser : Profile
    {
        public AutoMapperUser() {

            CreateMap<UserDetailsDTO, User>()
                .ForMember(dest => dest.UserId, opt => opt.Ignore())
                .ForMember(dest => dest.Password, opt => opt.Ignore())
                .ForMember(dest => dest.Comments, opt => opt.Ignore())
                .ForMember(dest => dest.UserTasks, opt => opt.Ignore())
                .ForMember(dest => dest.ProjectRoles, opt => opt.Ignore()) 
                .ForMember(dest => dest.GlobalRole, opt => opt.MapFrom(src => src.GlobalRole));


            CreateMap<User, UserDetailsDTO>()
                .ForMember(dest => dest.GlobalRole, opt => opt.MapFrom(src => src.GlobalRole));

            CreateMap<ManagerDto, User>()
              .ReverseMap();

        }
    }
}
