(function(){
  const PROJECTS_DATA = {
    categories: [
      {
        id:'selected-projects',
        title:{
          en:'Selected Projects',
          el:'Selected Projects',
          it:'Selected Projects',
          es:'Selected Projects',
          fr:'Selected Projects',
          zh:'Selected Projects',
          ar:'Selected Projects'
        }
      },
      {
        id:'high-end-installations',
        title:{
          en:'High-End Installations',
          el:'High-End Installations',
          it:'High-End Installations',
          es:'High-End Installations',
          fr:'High-End Installations',
          zh:'High-End Installations',
          ar:'High-End Installations'
        }
      },
      {
        id:'kitchen-installations',
        title:{
          en:'Kitchen Installations',
          el:'Kitchen Installations',
          it:'Kitchen Installations',
          es:'Kitchen Installations',
          fr:'Kitchen Installations',
          zh:'Kitchen Installations',
          ar:'Kitchen Installations'
        }
      },
      {
        id:'wardrobe-installations',
        title:{
          en:'Wardrobe Installations',
          el:'Wardrobe Installations',
          it:'Wardrobe Installations',
          es:'Wardrobe Installations',
          fr:'Wardrobe Installations',
          zh:'Wardrobe Installations',
          ar:'Wardrobe Installations'
        }
      },
      {
        id:'bespoke-joinery',
        title:{
          en:'Bespoke Joinery',
          el:'Bespoke Joinery',
          it:'Bespoke Joinery',
          es:'Bespoke Joinery',
          fr:'Bespoke Joinery',
          zh:'Bespoke Joinery',
          ar:'Bespoke Joinery'
        }
      },
      {
        id:'outdoor-structures',
        title:{
          en:'Outdoor Structures',
          el:'Outdoor Structures',
          it:'Outdoor Structures',
          es:'Outdoor Structures',
          fr:'Outdoor Structures',
          zh:'Outdoor Structures',
          ar:'Outdoor Structures'
        }
      }
    ],

    projects: [
      {
        id:'commercial-fit-out',
        category:'high-end-installations',
        title:'Commercial Fit-Out',
        folder:'High-End_Installations/commercial-fit-out',
        files:[
          '01.jpg','02.jpg','03.jpg','04.jpg','05.jpg','06.jpg','07.jpg','08.jpg','09.jpg','10.jpg',
          '11.jpg','12.jpg','13.jpg','14.jpg','15.jpg','17.jpg','18.jpg','19.jpg','20.jpg','21.jpg',
          '22.jpg','23.jpg','24.jpg','25.jpg','26.jpg','27.jpg','29.jpg','30.jpg','31.jpg','32.jpg',
          '34.jpg','35.jpg','36.jpg','37.jpg','38.jpg','39.jpg','40.jpg','41.jpg','42.jpg','43.jpg','44.jpg'
        ],
        cover:'cover.jpg'
      },

      {
        id:'hair-salon',
        category:'high-end-installations',
        title:'Hair Salon',
        folder:'High-End_Installations/hair-saloon',
        files:['01.jpg','01a.jpg','01b.jpg','03.jpg','04.jpg','05.jpg','06.jpg'],
        cover:'cover.jpg'
      },

      {
        id:'hospitality-bars-receptions',
        category:'high-end-installations',
        title:'Hospitality Bars & Receptions',
        folder:'High-End_Installations/hospitality-bars-receptions',
        files:['01.jpg','02.jpg','02a.jpg','03.jpg','03a.jpg','03b.jpg','04.jpg','04a.jpg','04b.jpg','05.jpg','06.jpg','07.jpg','08.jpg','09.jpg','10.jpg','11.jpg','12.jpg'],
        cover:'cover.jpg'
      },

      {
        id:'shop-fitting',
        category:'high-end-installations',
        title:'Shop Fitting',
        folder:'High-End_Installations/shop-fitting',
        files:[],
        cover:'cover.jpg'
      },

      {
        id:'kitchen-installation-01',
        category:'kitchen-installations',
        title:'Kitchen Installation 01',
        folder:'kitchen-installations/kitchen-installation-01',
        files:['01.jpg','02 - Copy.jpg'],
        cover:'cover.jpg'
      },

      {
        id:'kitchen-installation-02',
        category:'kitchen-installations',
        title:'Kitchen Installation 02',
        folder:'kitchen-installations/kitchen-installation-02',
        files:['01.jpg','02 - Copy.jpg'],
        cover:'cover.jpg'
      },

      {
        id:'kitchen-installation-03',
        category:'kitchen-installations',
        title:'Kitchen Installation 03',
        folder:'kitchen-installations/kitchen-installation-03',
        files:['01.jpg','02.jpg','18.jpg','19.jpg'],
        cover:'cover.jpg'
      },

      {
        id:'kitchen-installation-04',
        category:'kitchen-installations',
        title:'Kitchen Installation 04',
        folder:'kitchen-installations/kitchen-installation-04',
        files:['03.jpg','04.jpg','05.jpg','06.jpg','07.jpg','08.jpg','09.jpg','10.jpg','17.jpg'],
        cover:'cover.jpg'
      },

      {
        id:'kitchen-installation-05',
        category:'kitchen-installations',
        title:'Kitchen Installation 05',
        folder:'kitchen-installations/kitchen-installation-05',
        files:['11.jpg','12.jpg','13.jpg','14.jpg','15.jpg','16.jpg'],
        cover:'cover.jpg'
      },

      {
        id:'wordrobe-01',
        category:'wardrobe-installations',
        title:'Wardrobe Installation 01',
        folder:'wardrobes-installations/wordrobe-01',
        files:['04.jpg','05.jpg','06.jpg','07.jpg','08.jpg','09.jpg','10.jpg'],
        cover:'cover.jpg'
      },

      {
        id:'wordrobe-02',
        category:'wardrobe-installations',
        title:'Wardrobe Installation 02',
        folder:'wardrobes-installations/wordrobe-02',
        files:['19.jpg','20.jpg','21.jpg','23.jpg','24.jpg','25.jpg','26.jpg','27.jpg','28.jpg'],
        cover:'cover.jpg'
      },

      {
        id:'wordrobe-03',
        category:'wardrobe-installations',
        title:'Wardrobe Installation 03',
        folder:'wardrobes-installations/wordrobe-03',
        files:['16.jpg','17.jpg','18.jpg'],
        cover:'cover.jpg'
      },

      {
        id:'wordrobe-04',
        category:'wardrobe-installations',
        title:'Wardrobe Installation 04',
        folder:'wardrobes-installations/wordrobe-04',
        files:['11.jpg','12.jpg','13.jpg','14.jpg','15.jpg'],
        cover:'cover.jpg'
      },

      {
        id:'wordrobe-05',
        category:'wardrobe-installations',
        title:'Wardrobe Installation 05',
        folder:'wardrobes-installations/wordrobe-05',
        files:['29.jpg','30.jpg','31.jpg','32.jpg','33.jpg','34.jpg','35.jpg','36.jpg','37.jpg'],
        cover:'cover.jpg'
      },

      {
        id:'bathroom-furniture-01',
        category:'bespoke-joinery',
        title:'Bathroom Furniture 01',
        folder:'Bespoke_joineries/bathroom-furniture-01',
        files:['44.jpg','45.jpg','46.jpg','47.jpg','48.jpg','49.jpg','50.jpg'],
        cover:'cover.jpg'
      },

      {
        id:'bathroom-furniture-02',
        category:'bespoke-joinery',
        title:'Bathroom Furniture 02',
        folder:'Bespoke_joineries/bathroom-furniture-02',
        files:['40.jpg','41.jpg','42 - Copy.jpg'],
        cover:'cover.jpg'
      },

      {
        id:'bathroom-furniture-03',
        category:'bespoke-joinery',
        title:'Bathroom Furniture 03',
        folder:'Bespoke_joineries/bathroom-furniture-03',
        files:['51.jpg','52.jpg','53.jpg','54.jpg','55.jpg'],
        cover:'cover.jpg'
      },

      {
        id:'bespoke-constructions-01',
        category:'bespoke-joinery',
        title:'Bespoke Constructions 01',
        folder:'Bespoke_joineries/bespoke-constructions-01',
        files:['01.jpg','02.jpg','03.jpg','04.jpg','05.jpg','06.jpg','07.jpg','08.jpg','09.jpg','10.jpg','11.jpg','12.jpg'],
        cover:'cover.jpg'
      },

      {
        id:'bespoke-joineries',
        category:'bespoke-joinery',
        title:'Bespoke Joineries',
        folder:'Bespoke_joineries/bespoke-joineries',
        files:['01.jpg','02.jpg','03.jpg','05.jpg'],
        cover:'cover.jpg'
      },

      {
        id:'bespoke-showroom-display-01',
        category:'bespoke-joinery',
        title:'Bespoke Showroom Display 01',
        folder:'Bespoke_joineries/bespoke-showroom-display-01',
        files:['01.jpg','02.jpg','03.jpg','04.jpg','05.jpg','06.jpg'],
        cover:'cover.jpg'
      },

      {
        id:'fitted-bedroom-furniture-01',
        category:'bespoke-joinery',
        title:'Fitted Bedroom Furniture 01',
        folder:'Bespoke_joineries/fitted-bedroom-furniture-01',
        files:['40.jpg','41.jpg','42.jpg','43.jpg','44.jpg','45.jpg','46.jpg'],
        cover:'cover.jpg'
      },

      {
        id:'kitchen-bespoke-01',
        category:'bespoke-joinery',
        title:'Kitchen Bespoke 01',
        folder:'Bespoke_joineries/kitchen-bespoke-01',
        files:['48.jpg','49.jpg','50.jpg','51.jpg','52.jpg','53.jpg','54.jpg','55.jpg','56+.jpg'],
        cover:'cover.jpg'
      },

      {
        id:'kitchen-bespoke-02',
        category:'bespoke-joinery',
        title:'Kitchen Bespoke 02',
        folder:'Bespoke_joineries/kitchen-bespoke-02',
        files:['60.jpg','61.jpg','62.jpg'],
        cover:'cover.jpg'
      },

      {
        id:'kitchen-bespoke-03',
        category:'bespoke-joinery',
        title:'Kitchen Bespoke 03',
        folder:'Bespoke_joineries/kitchen-bespoke-03',
        files:['40.jpg','41.jpg','42.jpg','43.jpg','44.jpg','45.jpg','46.jpg','47.jpg'],
        cover:'cover.jpg'
      },

      {
        id:'library-display-wall',
        category:'bespoke-joinery',
        title:'Library Display Wall',
        folder:'Bespoke_joineries/library-display-wall',
        files:['01.jpg','02.jpg','03.jpg','04.jpg','05.jpg','06.jpg','07.jpg','08.jpg','09.jpg','10.jpg','11.jpg','12.jpg','13.jpg','14.jpg','15.jpg','16.jpg','17.jpg','18.jpg','19.jpg','20.jpg'],
        cover:'cover.jpg'
      },

      {
        id:'under-stair-storage',
        category:'bespoke-joinery',
        title:'Under-Stair Storage',
        folder:'Bespoke_joineries/under-stair-storage',
        files:['01.jpg','02.jpg','03.jpg','04.jpg','05.jpg','06.jpg','07.jpg','08.jpg','09.jpg'],
        cover:'cover.jpg'
      },

      {
        id:'under-stair-storage-01',
        category:'bespoke-joinery',
        title:'Under-Stair Storage 01',
        folder:'Bespoke_joineries/under-stair-storage-01',
        files:['01.jpg','02.jpg'],
        cover:'cover.jpg'
      },

      {
        id:'utility-plant-enclosure',
        category:'bespoke-joinery',
        title:'Utility Plant Enclosure',
        folder:'Bespoke_joineries/utility-plant-enclosure',
        files:['01.jpg','02.jpg','03.jpg','04.jpg','05.jpg'],
        cover:'cover.jpg'
      },

      {
        id:'utility-plant-enclosure-01',
        category:'bespoke-joinery',
        title:'Utility Plant Enclosure 01',
        folder:'Bespoke_joineries/utility-plant-enclosure-01',
        files:['01.jpg','02.jpg','03 - Copy.jpg','03.jpg','04.jpg','05.jpg'],
        cover:'cover.jpg'
      },

      {
        id:'wine-spirits-feature-wall',
        category:'bespoke-joinery',
        title:'Wine & Spirits Feature Wall',
        folder:'Bespoke_joineries/wine-spirits-feature-wall',
        files:['03.jpg','04.jpg','05.jpg','06.jpg','07.jpg','08.jpg','09.jpg','10.jpg','11.jpg'],
        cover:'cover.jpg'
      },

      {
        id:'workshop-fabrication',
        category:'bespoke-joinery',
        title:'Workshop Fabrication',
        folder:'Bespoke_joineries/workshop-fabrication',
        files:['01.jpg','02.jpg','03.jpg','04.jpg','07.jpg','08.jpg','09.jpg','10.jpg'],
        cover:'cover.jpg'
      },

      {
        id:'bespoke-plywood-kitchen-utility',
        category:'outdoor-structures',
        title:'Bespoke Plywood Kitchen Utility',
        folder:'Outdoor_Structures/bespoke-plywood-kitchen-utility',
        files:['05.jpg','08.jpg','09.jpg','10.jpg'],
        cover:'cover.jpg'
      },

      {
        id:'garden-bench-feature-01',
        category:'outdoor-structures',
        title:'Garden Bench Feature 01',
        folder:'Outdoor_Structures/garden-bench-feature-01',
        files:['01.jpg','02.jpg','03.jpg','04.jpg','05.jpg','06.jpg','07.jpg','08.jpg','09.jpg','10.jpg','11.jpg','12.jpg','13.jpg'],
        cover:'cover.jpg'
      },

      {
        id:'outdoor-pavilion-garden-kitchen',
        category:'outdoor-structures',
        title:'Outdoor Pavilion & Garden Kitchen',
        folder:'Outdoor_Structures/outdoor-pavilion-garden-kitchen',
        files:['01.jpg','02.jpg','03.jpg','04.jpg','05.jpg','06.jpg','07.jpg'],
        cover:'cover.jpg'
      },

      {
        id:'shopfront-01',
        category:'outdoor-structures',
        title:'Shopfront 01',
        folder:'Outdoor_Structures/shopfront-01',
        files:['01.jpg','02.jpg','03.jpg','04.jpg','05.jpg','06.jpg'],
        cover:'cover.jpg'
      }
    ]
  };

  window.PROJECTS_DATA = PROJECTS_DATA;
})();