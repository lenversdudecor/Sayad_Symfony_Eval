<?php

namespace App\Controller;

use App\Repository\RecipeRepository;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

class HomeController extends AbstractController
{
    #[Route('/', name: 'app_home')] // Vérifie bien que la route est "/"
    public function index(RecipeRepository $recipeRepository): Response
    {
        // C'est cette ligne qui manquait ou qui était mal écrite !
        $recipes = $recipeRepository->findAll();

        return $this->render('home/index.html.twig', [
            'recipes' => $recipes, // On envoie les recettes à Twig
        ]);
    }
}