<script setup lang="ts">
import ActionList from './components/ActionList.vue';

</script>

<template>
  <nav class="navbar navbar-expand-lg bg-body-tertiary">
    <div class="container-fluid">
      <h1><code>b-code</code> <small class="text-body-secondary">web app remote control</small></h1>
      <div class="d-flex">

        <button class="btn btn-secondary" type="button">Advanced mode</button>
        <button class="btn btn-secondary ms-1" type="button">Help mode</button>
      </div>
    </div>
  </nav>

  <div class="container-fluid">
    <div class="row">
      <div class="col">
        <div class="container">
          <!-- First container content -->
        </div>
        <div class="container">
          <!-- Second container content -->
        </div>
        <div class="container mt-3">
          <!-- Sun container content -->
        </div>
      </div>
      <div class="col">
        <ActionList />
        <ul class="nav nav-tabs">
          <li class="nav-item">
            <a class="nav-link active" data-bs-toggle="tab" href="#sound">Sound</a>
          </li>
          <li class="nav-item">
            <a class="nav-link" data-bs-toggle="tab" href="#display">Display</a>
          </li>
          <li class="nav-item">
            <a class="nav-link" data-bs-toggle="tab" href="#actions">Actions</a>
          </li>
          <li class="nav-item">
            <a class="nav-link" data-bs-toggle="tab" href="#all">All</a>
          </li>
        </ul>
        <div class="tab-content">
          <div class="tab-pane fade show active" id="sound">
            <!-- Sound tab content -->
          </div>
          <div class="tab-pane fade" id="display">
            <!-- Display tab content -->
          </div>
          <div class="tab-pane fade" id="actions">
            <!-- Actions tab content -->
          </div>
          <div class="tab-pane fade" id="all">
            <!-- All tab content -->
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
