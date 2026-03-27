import React from "react";
import Divider from '@mui/material/Divider';
import { styled, useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import MuiDrawer from '@mui/material/Drawer';
// import MuiAppBar, { AppBarProps  } from '@mui/material/AppBar';
import Avatar from '@mui/material/Avatar';
import List from '@mui/material/List';
import IconButton from '@mui/material/IconButton';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import InboxIcon from '@mui/icons-material/MoveToInbox';
import MailIcon from '@mui/icons-material/Mail';
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import PeopleAltOutlinedIcon from '@mui/icons-material/PeopleAltOutlined';
import ContactsOutlinedIcon from '@mui/icons-material/ContactsOutlined';
import ContentPasteSearchOutlinedIcon from '@mui/icons-material/ContentPasteSearchOutlined';
import Person2OutlinedIcon from '@mui/icons-material/Person2Outlined';
import CalendarTodayOutlinedIcon from '@mui/icons-material/CalendarTodayOutlined';
import HelpOutlineOutlinedIcon from '@mui/icons-material/HelpOutlineOutlined';
import BarChartOutlinedIcon from '@mui/icons-material/BarChartOutlined';
import PieChartOutlineOutlinedIcon from '@mui/icons-material/PieChartOutlineOutlined';
import TimelineOutlinedIcon from '@mui/icons-material/TimelineOutlined';
import MapOutlinedIcon from '@mui/icons-material/MapOutlined';
import { Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useLocation } from 'react-router-dom';
import { grey } from '@mui/material/colors';
// import MenuIcon from '@mui/icons-material/Menu';

const drawerWidth = 240;
 
const closedMixin = (theme) => ({
  transition: theme.transitions.create('width', {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  overflowX: 'hidden',
  width: `calc(${theme.spacing(7)} + 1px)`,
  [theme.breakpoints.up('sm')]: {
    width: `calc(${theme.spacing(8)} + 1px)`,
  },
});
const DrawerHeader = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'flex-end',
  padding: theme.spacing(0, 1),
  // necessary for content to be below app bar
  ...theme.mixins.toolbar,
}));
const Drawer = styled(MuiDrawer, { shouldForwardProp: (prop) => prop !== 'open' })(
  ({ theme }) => ({
    width: drawerWidth,
    flexShrink: 0,
    whiteSpace: 'nowrap',
    boxSizing: 'border-box',
    variants: [
      {
        props: ({ open }) => open,
        style: {
          // ...openedMixin(theme),
          // '& .MuiDrawer-paper': openedMixin(theme),
        },
      },
      {
        props: ({ open }) => !open,
        style: {
          ...closedMixin(theme),
          '& .MuiDrawer-paper': closedMixin(theme),
        },
      },
    ],
  }),
);

const Array1 = [
  {
    "text": "Dashboard",
    "icon": <HomeOutlinedIcon />,
    "path": "/"
  },
  {
    "text": "Manage Team",
    "icon": <PeopleAltOutlinedIcon />,
    "path": "/Team"
  },
  {
    "text": "Contacts Information",
    "icon": <ContactsOutlinedIcon />,
    "path": "/contacts"
  },
  {
    "text": "Invoices Balances",
    "icon": <ContentPasteSearchOutlinedIcon />,
    "path": "/invoices"
  }
]

const Array2 = [
  {
    "text": "profile Form",
    "icon": <Person2OutlinedIcon />,
    "path": "/form"
  },
  {
    "text": "Calender",
    "icon": <CalendarTodayOutlinedIcon />,
    "path": "/Calendar"
  },
  {
    "text": "FAQ page",
    "icon": <HelpOutlineOutlinedIcon />,
    "path": "/faq"
  }
]

const Array3 = [
  {
    "text": "Bar Chart",
    "icon": <BarChartOutlinedIcon />,
    "path": "/bar"
  },
  {
    "text": "Pie Chart",
    "icon": <PieChartOutlineOutlinedIcon />,
    "path": "/pie"
  },
  {
    "text": "Line Chart",
    "icon": <TimelineOutlinedIcon />,
    "path": "/line"
  },
  {
    "text": "Geography Chart",
    "icon": <MapOutlinedIcon />,
    "path": "/geography"
  }
]
export default function SideBar({ open, handleDrawerClose }) {
  const theme = useTheme();
   const navigate = useNavigate();
   let location = useLocation();
  return (


    <Drawer variant="permanent" open={open}>
      <DrawerHeader>
        <IconButton onClick={handleDrawerClose}>
          {theme.direction === 'rtl' ? <ChevronRightIcon /> : <ChevronLeftIcon />}
        </IconButton>
      </DrawerHeader>
       <Divider />
        <Avatar sx={{mx:"auto" , width:open ? "88px" : "44px" , height:open ? "88px" : "44px" ,  my:1 , border:"2px solid grey" , transition:".25s"}} alt="Remy Sharp" src="https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcRIWa73zRdR4fhma2eG0TcRpxgsLjEaToqwT0Japdx6EVMxXLJb" />
      <Typography  align="center" sx={{fontSize: open ? 17 : 0 , transition:".25s"}}>
      Abdullah
      </Typography>
      <Typography align="center"  sx={{fontSize: open ? 17 : 0 , transition:".25s" , color:theme.palette.info.main}}>
      Admin
      </Typography>
      <Divider />
      <List>
        {Array1.map((item) => (
          <ListItem key={item.path} disablePadding sx={{ display: 'block' }}>
            <ListItemButton
            onClick={() => {
              navigate(item.path);
            }}
              sx={[
                {
                  minHeight: 48,
                  px: 2.5,
                  bgcolor: location.pathname  === item.path ? theme.palette.mode === 'dark' ? grey[800] :  grey[300]  : null , 
                }, 
                open
                  ? {
                    justifyContent: 'initial',
                  }
                  : {
                    justifyContent: 'center',
                  },
              ]}
            >
              <ListItemIcon
                sx={[
                  {
                    minWidth: 0,
                    justifyContent: 'center',
                  },
                  open
                    ? {
                      mr: 3,
                    }
                    : {
                      mr: 'auto',
                    },
                ]}
              >
                {item.icon}
              </ListItemIcon>
              <ListItemText
                primary={item.text}
                sx={[
                  open
                    ? {
                      opacity: 1,
                    }
                    : {
                      opacity: 0,
                    },
                ]}
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      <Divider />
      <List>
        {Array2.map((item) => (
          <ListItem key={item.path} disablePadding sx={{ display: 'block' }}>
            <ListItemButton
             onClick={() => {
              navigate(item.path);
            }}
              sx={[
                {
                  minHeight: 48,
                  px: 2.5,
                 bgcolor: location.pathname  === item.path ? theme.palette.mode === 'dark' ? grey[800] :  grey[300]  : null , 
                },
                open
                  ? {
                    justifyContent: 'initial',
                  }
                  : {
                    justifyContent: 'center',
                  },
              ]}
            >
              <ListItemIcon
                sx={[
                  {
                    minWidth: 0,
                    justifyContent: 'center',
                  },
                  open
                    ? {
                      mr: 3,
                    }
                    : {
                      mr: 'auto',
                    },
                ]}
              >
                {item.icon}
              </ListItemIcon>
              <ListItemText
                primary={item.text}
                sx={[
                  open
                    ? {
                      opacity: 1,
                    }
                    : {
                      opacity: 0,
                    },
                ]}
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      <Divider />

      <List>
        {Array3.map((item) => (
          <ListItem key={item.path} disablePadding sx={{ display: 'block' }}>
            <ListItemButton
             onClick={() => {
              navigate(item.path);
            }}
              sx={[
                {
                  minHeight: 48,
                  px: 2.5,
                   bgcolor: location.pathname  === item.path ? theme.palette.mode === 'dark' ? grey[800] :  grey[300]  : null , 
                },
                open
                  ? {
                    justifyContent: 'initial',
                  }
                  : {
                    justifyContent: 'center',
                  },
              ]}
            >
              <ListItemIcon
                sx={[
                  {
                    minWidth: 0,
                    justifyContent: 'center',
                  },
                  open
                    ? {
                      mr: 3,
                    }
                    : {
                      mr: 'auto',
                    },
                ]}
              >
                {item.icon}
              </ListItemIcon>
              <ListItemText
                primary={item.text}
                sx={[
                  open
                    ? {
                      opacity: 1,
                    }
                    : {
                      opacity: 0,
                    },
                ]}
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>

    </Drawer>

  )
}