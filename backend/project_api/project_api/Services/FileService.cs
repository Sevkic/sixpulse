namespace project_api.Services
{
    public class FileService
    {
        public void SaveFile(IFormFile file)
        {
            var folder = Path.Combine(Directory.GetCurrentDirectory(), "..\\..\\..\\..\\Files\\UserImages");
            if (!Directory.Exists(folder))
            {
                Directory.CreateDirectory(folder);
            }
            var filePath = Path.Combine(folder,file.FileName);
            var stream = new FileStream(filePath, FileMode.Create);
            file.CopyTo(stream);
        }
    }
}
