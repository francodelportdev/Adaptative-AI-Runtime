mod hardware;
mod model;
mod recommender;

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .plugin(tauri_plugin_dialog::init())
        .manage(recommender::ProfileCache::default())
        .invoke_handler(tauri::generate_handler![
            hardware::get_hardware_info,
            model::analyze_model,
            recommender::recommend_plan,
            recommender::evaluate_plan
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
