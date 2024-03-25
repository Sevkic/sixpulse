using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using project_api.Services;

namespace project_api.Controllers
{

    [Route("api/[controller]")]
    [ApiController]
    public class FileController : ControllerBase
    {

        private readonly FileService fileService;

        public FileController(FileService fileService) {
            this.fileService = fileService;
        }


        [HttpPost("profile-image")]
        public void UploadUserImage(IFormFile file)
        {
            String path = "..\\..\\..\\..\\Files\\UserImages";
            fileService.SaveFile(file, path);
        }
    }
}
