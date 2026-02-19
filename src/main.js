import './style.css'
import * as wjcGrid from '@mescius/wijmo.grid';

document.querySelector('#app').innerHTML = `
  <div>
    <h2>Wijmo TreeGrid with Hierarchical Data</h2>
    <div id="treeGrid"></div>
  </div>
`

var organizationStructure = [
  {
    name: "Engineering",
    type: "Department",
    teams: [
      {
        name: "Frontend Team",
        type: "Team",
        members: [
          {
            name: "John Chen",
            type: "Employee",
            title: "Senior Frontend Engineer",
            location: "Remote"
          }, {
            name: "Ava Martinez",
            type: "Employee",
            title: "UI Engineer",
            location: "Remote"
          }, {
            name: "Steve Allen",
            type: "Employee",
            title: "UX Enginner",
            location: "Remote"
          }
        ]
      }, {
        name: "Backend Team",
        type: "Team",
        members: [
          {
            name: "Ethan Williams",
            type: "Employee",
            title: "Senior Backend Engineer",
            location: "Remote"
          }, {
            name: "Isabella Rossi",
            type: "Employee",
            title: "Database Administrator",
            location: "Remote"
          }, {
            name: "Amelia Patel",
            type: "Employee",
            title: "Platform Engineer",
            location: "Remote"
          }
        ]
      }
    ]
  }, {
    name: "Marketing",
    type: "Department",
    teams: [
      {
        name: "Brand Strategy Team",
        type: "Team",
        members: [
          {
            name: "Benjamin Carter",
            type: "Employee",
            title: "Brand Strategy Lead",
            location: "Remote"
          }, {
            name: "Olivia Bennet",
            type: "Employee",
            title: "Brand Specialist",
            location: "Remote"
          },
        ]
      }, {
        name: "Product Marketing Team",
        type: "Team",
        members: [
          {
            name: "Sophia Nguyen",
            type: "Employee",
            title: "Product Marketing Lead",
            location: "Remote"
          }, {
            name: "Liam O'Connor",
            type: "Employee",
            title: "Product Marketing Specialist",
            location: "Remote"
          },
        ]
      }
    ]
  }, {
    name: "Sales",
    type: "Department",
    teams: [
      {
        name: "Sales Team",
        type: "Team",
        members: [
          {
            name: "Charlotte Lee",
            type: "Employee",
            title: "Director of Sales",
            location: "Remote"
          }, {
            name: "Gabrial Hernandez",
            type: "Employee",
            title: "Product Consultant",
            location: "Remote"
          }, {
            name: "Alexander Brooks",
            type: "Employee",
            title: "Product Consultant",
            location: "Remote"
          },
        ]
      }
    ]
  }, {
    name: "Technical Support",
    type: "Department",
    teams: [
      {
        name: "Support Team",
        type: "Team",
        members: [
          {
            name: "Noah Thompson",
            type: "Employee",
            title: "Technical Support Director",
            location: "Remote"
          }, {
            name: "Chloe Johnson",
            type: "Employee",
            title: "Technical Engineer",
            location: "Remote"
          }, {
            name: "Samuel Wright",
            type: "Employee",
            title: "Technical Engineer",
            location: "Remote"
          },
        ]
      }
    ]
  }
];

var treeGrid = new wjcGrid.FlexGrid("#treeGrid", {
  headersVisibility: 'Column',
  childItemsPath: ['teams', 'members'],
  autoGenerateColumns: false,
  columns: [
    { binding: 'name', header: 'Name', width: '2*' },
    { binding: 'type', header: 'Type', width: '*', allowSorting: false },
    { binding: 'title', header: 'Title', width: '2*', allowSorting: false },
    { binding: 'location', header: 'Location', width: '*', allowSorting: false }
  ],
  itemsSource: organizationStructure
});