using EtourProj.DTOs;

namespace EtourProj.DTO
{
    public class ItineraryMasterDto
    {
        public int ItineraryId { get; set; }
        public int? DayNo { get; set; }
        public string DetailHeader { get; set; }
        public string DayDetail { get; set; }
        public int? PackageId { get; set; }
       // public PackageMasterDto? Package { get; internal set; }

        // Optional: Include package info if needed
         public PackageMasterDto Package { get; set; }
    }

    
}
