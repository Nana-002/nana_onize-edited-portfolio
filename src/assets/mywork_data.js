// import project1_img from '../assets/project_1.png'
// import project2_img from '../assets/project_2.jpg'
// import project3_img from '../assets/project_3.jpg'
// import project4_img from '../assets/project_4.jpg'
// import project5_img from '../assets/project_5.png'
// import project6_img from '../assets/project_6.png'

// const mywork_data = [
//     {
//         w_no:1,
//         w_name:"Web design",
//         w_img:project1_img
//     },
//     {
//         w_no:2,
//         w_name:"Web design",
//         w_img:project2_img
//     },
//     {
//         w_no:3,
//         w_name:"Web design",
//         w_img:project3_img
//     },
//     {
//         w_no:4,
//         w_name:"Web design",
//         w_img:project4_img
//     },
//     {
//         w_no:5,
//         w_name:"Web design",
//         w_img:project5_img
//     },
//     {
//         w_no:6,
//         w_name:"Web design",
//         w_img:project6_img
//     },
// ]
 
// export default mywork_data;

// Web development projects — these link to full detail pages
import oya_digital from './oya_digital.jpg'
import movie_app from './movie_app.jpg'
import shopping_cart from './shopping_cart.jpg'

// Graphics design samples — display only, no detail page
import poster_design from './poster_design.jpg'
import wedding_invite from './wedding_invite.jpg'
import business_card from './business_card.jpg'
import flyer_design from './flyer_design.jpg'
import logo_design from './logo_design.jpg'

const mywork_data = [
    {
        w_img: oya_digital,
        type: "project",
        slug: "oya-digital-enterprise",
        title: "Oya Digital Enterprise"
    },
    {
        w_img: movie_app,
        type: "project",
        slug: "movie-app",
        title: "Movie App"
    },
    {
        w_img: shopping_cart,
        type: "project",
        slug: "shopping-cart-app",
        title: "Shopping Cart App"
    },
    {
        w_img: poster_design,
        type: "graphics",
        title: "Event Poster Design"
    },
    {
        w_img: wedding_invite,
        type: "graphics",
        title: "Wedding Invitation Design"
    },
    {
        w_img: business_card,
        type: "graphics",
        title: "Business Card Design"
    },
    {
        w_img: flyer_design,
        type: "graphics",
        title: "Flyer Design"
    },
    {
        w_img: logo_design,
        type: "graphics",
        title: "Logo Design"
    },
]

export default mywork_data;