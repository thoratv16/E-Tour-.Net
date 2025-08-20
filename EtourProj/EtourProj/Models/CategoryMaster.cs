using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace EtourProj.Models
{

    namespace EtourProject.Models
    {
        [Table("categorymaster")]
        public class CategoryMaster
        {
            [Key]
            [Column("ctg_master_id")]
            public int CtgMasterId { get; set; }

            [Required, MaxLength(20)]
            [Column("ctg_id")]
            public string? CtgId { get; set; }

            [MaxLength(20)]
            [Column("sub_ctg_name")]
            public string? SubCtgName { get; set; }

            [MaxLength(30)]
            [Column("ctg_name")]
            public string? CtgName { get; set; }

            [MaxLength(50)]
            [Column("ctg_img_path")]
            public string? CtgImgPath { get; set; }

            [Column("flag")]
            public bool? Flag { get; set; }

            [Column("ctg_desc")]
            [MaxLength(50)]
            public string? CtgDesc { get; set; }

            [Column("ctg_features")]
            [MaxLength(100)]
            public string? CtgFeatures { get; set; }

            public ICollection<PackageMaster>? Packages { get; set; }
        }
    }
}
