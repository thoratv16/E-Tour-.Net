using EtourProj.DTO;

namespace EtourProj.DTOs
{
    public class PackageMasterDto
    {
        public int PackageId { get; set; }
        public string PackageName { get; set; }
        public string PackageInfo { get; set; }
        public string PackageImagePath { get; set; }
        public int? DurationDays { get; set; }
        public DateTime? StartDate { get; set; }
        public DateTime? EndDate { get; set; }
        public int? CtgMasterId { get; set; }

        
    }
}
