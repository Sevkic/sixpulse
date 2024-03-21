using AutoMapper;
using project_api.dto;
using project_api.Models;

namespace project_api.Mappings
{
    public class AutoMapperUserRegistration : Profile
    {
        public AutoMapperUserRegistration()
        {

            CreateMap<UserRegistrationRequest, User>()
                .ForMember(dest => dest.UserId, opt => opt.Ignore())
                .ForMember(dest => dest.GlobalRole, opt => opt.Ignore())
                .ForMember(dest => dest.Comments, opt => opt.Ignore())
                .ForMember(dest => dest.UserActivities, opt => opt.Ignore())
                .ForMember(dest => dest.projectRoles, opt => opt.Ignore());
        }
    }
}