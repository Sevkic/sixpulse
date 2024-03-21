using AutoMapper;
using project_api.dto.User;
using project_api.Models.userEntity;

namespace project_api.Mappings
{
    public class AutoMapperUserActivity : Profile
    {
        public AutoMapperUserActivity() 
        {   
            CreateMap<UserActivity, UserActivityDTO>()
                .ForMember(dest => dest.Created, opt => opt.Ignore())
                .ForMember(dest => dest.CreatedBy, opt => opt.Ignore());
        }
    }
}
