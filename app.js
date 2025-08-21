let userCoordinateX = 10;
let userCoordinateY = -2;
let destinationCoordX = 3;
let destinationCoordY = 12;

let destinationUserDistance = Math.sqrt(Math.pow(destinationCoordX - userCoordinateX, 2) +
 Math.pow(destinationCoordY - userCoordinateY, 2));

console.log(`Расстояние от Полльзоваткля в координатах (${userCoordinateX}; ${userCoordinateY})
    До точки назначения в координатах (${destinationCoordX}; ${destinationCoordY}):
    ${destinationUserDistance}`);