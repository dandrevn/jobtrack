<?php

namespace App\Controllers\Api;

use CodeIgniter\RESTful\ResourceController;

class HealthController extends ResourceController
{
    public function index()
    {
        // Confirm that the JobTrack API is available.
        return $this->respond([
            'status'  => 'success',
            'message' => 'JobTrack API is running.',
        ]);
    }
}