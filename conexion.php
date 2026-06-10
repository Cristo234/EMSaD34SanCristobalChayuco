<?php
    $conn = mysqli_connect("localhost", "root", "", "bdemsad34");
    if (!$conn){
        diev  ("Error de Conexion" . mysqli_connect_error());
    }
    echo "Conexion exitosa";
?>