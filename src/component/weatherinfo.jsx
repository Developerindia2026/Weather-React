import * as React from "react";
import { styled } from "@mui/material/styles";
import Card from "@mui/material/Card";
import CardHeader from "@mui/material/CardHeader";
import CardMedia from "@mui/material/CardMedia";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";
import Collapse from "@mui/material/Collapse";
import Avatar from "@mui/material/Avatar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import { red } from "@mui/material/colors";
import FavoriteIcon from "@mui/icons-material/Favorite";
import ShareIcon from "@mui/icons-material/Share";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import "../style/weatherinfo.css";
import AcUnitIcon from "@mui/icons-material/AcUnit";
import SunnyIcon from "@mui/icons-material/Sunny";
import ThunderstormIcon from "@mui/icons-material/Thunderstorm";

const ExpandMore = styled((props) => {
  const { expand, ...other } = props;
  return <IconButton {...other} />;
})(({ theme }) => ({
  marginLeft: "auto",
  transition: theme.transitions.create("transform", {
    duration: theme.transitions.duration.shortest,
  }),
  variants: [
    {
      props: ({ expand }) => !expand,
      style: {
        transform: "rotate(0deg)",
      },
    },
    {
      props: ({ expand }) => !!expand,
      style: {
        transform: "rotate(180deg)",
      },
    },
  ],
}));

function WeatherInfo({ info }) {
  const [expanded, setExpanded] = React.useState(false);

  const handleExpandClick = () => {
    setExpanded(!expanded);
  };

  const Hot =
    "https://media.istockphoto.com/id/1323823418/photo/low-angle-view-thermometer-on-blue-sky-with-sun-shining.jpg?s=612x612&w=0&k=20&c=LwLCGF902C-DNwKgCMCR12zFnB4g1INWzlk1JPOidRk=";

  const Cold =
    "https://media.istockphoto.com/id/1359419539/photo/portrait-shot-of-the-caucasian-good-looking-mature-man-in-casual-style-is-freezing-on-the.jpg?s=612x612&w=0&k=20&c=LvOn_hlOvxPg58uh9ABasYMhILFANNo_mvf8i-T1DwM=";

  const rainy =
    "https://media.istockphoto.com/id/1257951336/photo/transparent-umbrella-under-rain-against-water-drops-splash-background-rainy-weather-concept.jpg?s=612x612&w=0&k=20&c=lNvbIw1wReb-owe7_rMgW8lZz1zElqs5BOY1AZhyRXs=";

  if (!info) {
    return <h2 className="no-data">🌍 Search Any City To View Weather</h2>;
  }

  return (
    <>
      <div className="main-card">
        <Card
          sx={{
            maxWidth: 500,
          }}
          className="weather-card"
        >
          <CardMedia
            component="img"
            height="194"
            image={
              info.weather === "Rainy"
                ? rainy
                : info.temperature > 20
                  ? Hot
                  : Cold
            }
          />
          <CardContent className="contents">
            <Typography className="heading-main" sx={{ marginBottom: 2 }}>
              {info.name},
              {info.weather === "Rainy"
                ? <AcUnitIcon/>
                : info.temperature > 20
                  ? <SunnyIcon/>
                  : <ThunderstormIcon/>}
            </Typography>
            <Typography sx={{ marginBottom: 2 }}>
              Weather Condition: {info.weather}
            </Typography>
            <Typography sx={{ marginBottom: 2 }}>
              Temperature Status: {info.temperature}°C
            </Typography>
            <Typography sx={{ marginBottom: 2 }}>
              Temperature MAX: {info.temp_max}
            </Typography>
            <Typography sx={{ marginBottom: 2 }}>
              Temperature Min: {info.temp_min}
            </Typography>
          </CardContent>
        </Card>
      </div>
    </>
  );
}

export default WeatherInfo;
