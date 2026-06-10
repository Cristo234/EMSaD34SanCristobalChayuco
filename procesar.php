<?php
    include ("conexion.php");

    $nombre = $_POST['nombre'];
    $apellidos = $_POST['apellidos'];
    $correo = $_POST['correo'];
    $asunto = $_POST['asunto'];
    $mensaje = $_POST['mensaje'];

    $sql = "INSERT INTO mensajes (nombre, apellidos, correo, asunto, mensaje) 
    VALUES ('$nombre', '$apellidos', '$correo', '$asunto', '$mensaje')";

    if (mysqli_query($conn, $sql)){
        echo "Datos guardados correctamente";
     }else{
        echo "Error: " . mysqli_error($conn);
    }

?>