using AutoMapper;
using project_api.dto;
using project_api.Models;

namespace project_api.Mappings
{
    public class AutoMapperUser : Profile
    {
        public AutoMapperUser() {

            CreateMap<User, UserDetailsDTO>();

            CreateMap<UserDetailsDTO, User>()
                .ForMember(dest => dest.UserId, opt => opt.Ignore())
                .ForMember(dest => dest.Password, opt => opt.Ignore())
                .ForMember(dest => dest.GlobalRole, opt => opt.Ignore())
                .ForMember(dest => dest.Comments, opt => opt.Ignore())
                .ForMember(dest => dest.UserActivities, opt => opt.Ignore())
                .ForMember(dest => dest.projectRoles, opt => opt.Ignore());
        }
    }
}
